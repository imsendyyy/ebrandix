// app/api/generate/route.ts

import { NextRequest, NextResponse } from "next/server";
import Template from "@/models/Template";
import Layout from "@/models/Layouts";
import Business from "@/models/Business";
import { connectDB } from "@/lib/backend/db";
import cloudinary from "@/lib/backend/cloudinary";
import GeneratedPost from "@/models/GeneratedPost";
import { getUserFromToken } from "@/lib/backend/adminAuth";

export const runtime = "nodejs";

const ICONS = {
  phone: "https://cdn-icons-png.flaticon.com/512/597/597177.png",
  address: "https://cdn-icons-png.flaticon.com/512/684/684908.png"
};

/* ================= HELPERS ================= */

function drawMultilineText(
  ctx: any,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  align: string = "left"
) {
  const words = text.split(" ");
  let line = "";
  const lines: string[] = [];

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + " ";
    const testWidth = ctx.measureText(testLine).width;

    if (testWidth > maxWidth && n > 0) {
      lines.push(line.trim());
      line = words[n] + " ";
    } else {
      line = testLine;
    }
  }

  lines.push(line.trim());

  lines.forEach((l, i) => {
    let drawX = x;

    if (align === "center") {
      drawX = x;
    } else if (align === "right") {
      drawX = x;
    }

    ctx.fillText(l, drawX, y + i * lineHeight);
  });
}

// ✅ Image fit (no stretching)
function drawImageFit(ctx: any, img: any, field: any) {
  const aspect = img.width / img.height;
  let w = field.width || 100;
  let h = field.height || 100;

  if (w / h > aspect) {
    w = h * aspect;
  } else {
    h = w / aspect;
  }

  ctx.drawImage(img, field.x, field.y, w, h);
}

/* ================= API ================= */

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    /* 🔐 AUTH */
    const { userId } = await getUserFromToken();

    if (!userId) {
      return NextResponse.json(
        { message: "UserId is required" },
        { status: 400 }
      );
    }

    /* 📥 BODY */
    const { templateId } = await req.json();

    if (!templateId) {
      return NextResponse.json(
        { error: "Template ID required" },
        { status: 400 }
      );
    }

    /* 📦 FETCH DATA */
    const template = await Template.findById(templateId);
    if (!template) throw new Error("Template not found");

    const layout = await Layout.findById(template.layoutId);
    if (!layout) throw new Error("Layout not found");

    const business = await Business.findOne({ userId });
    if (!business) throw new Error("Business not found");

    /* 🎨 CANVAS */
    const { createCanvas, loadImage } = await import("@napi-rs/canvas");

    const canvas = createCanvas(layout.width, layout.height);
    const ctx = canvas.getContext("2d");

    /* 🖼️ BACKGROUND */
    const bg = await loadImage(template.backgroundUrl);
    ctx.drawImage(bg, 0, 0, layout.width, layout.height);

    console.log("layout", layout)

    /* ✍️ RENDER FIELDS */
    for (const field of layout.fields) {
      const value = business[field.key];
      if (!value) continue;

      // 🔴 DEBUG BOX (enable when needed)
      if (field.debug) {
        ctx.strokeStyle = "red";
        ctx.strokeRect(
          field.x,
          field.y,
          field.width || 200,
          field.height || 50
        );
      }

      /* ===== TEXT ===== */
      if (field.type === "text") {
        const fontSize = field.fontSize || 40;
        const fontWeight = field.fontWeight || "normal";
        const fontFamily = field.fontFamily || "Arial";

        ctx.fillStyle = field.color || "#ffffff";
        ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;

        const align = field.align || "left";
        ctx.textAlign = align;
        ctx.textBaseline = "top";

        const maxWidth = field.maxWidth || field.width || 400;
        const lineHeight = field.lineHeight || fontSize * 1.3;

        let textX = field.x;

        // 🔥 ICON LOGIC
        if (field.key === "phone" || field.key === "address") {
          try {
            const iconUrl = ICONS[field.key as keyof typeof ICONS];
            const icon = await loadImage(iconUrl);

            const iconSize = fontSize;
            const gap = 10;

            if (align === "right") {
              const iconX = field.x - iconSize - gap;
              ctx.drawImage(icon, iconX, field.y, iconSize, iconSize);
            } else {
              ctx.drawImage(icon, field.x, field.y, iconSize, iconSize);
              textX = field.x + iconSize + gap;
            }

          } catch (e) {
            console.log("Icon load failed:", field.key);
          }
        }

        drawMultilineText(
          ctx,
          String(value),
          textX,
          field.y,
          maxWidth,
          lineHeight,
          align
        );
      }

      /* ===== IMAGE ===== */
      if (field.type === "image") {
        try {
          const img = await loadImage(value);
          drawImageFit(ctx, img, field);
        } catch (e) {
          console.log("Image load failed:", field.key);
        }
      }
    }

    /* 📦 BUFFER */
    const buffer = await canvas.encode("png");

    /* ☁️ UPLOAD */
    const uploadRes: any = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "ebrandix/generated" },
        (err, result) => {
          if (err) reject(err);
          else resolve(result);
        }
      );

      stream.end(buffer);
    });

    /* 💾 SAVE */
    const saved = await GeneratedPost.create({
      userId,
      templateId,
      imageUrl: uploadRes.secure_url,
    });

    /* 🚀 RESPONSE */
    return NextResponse.json({
      success: true,
      imageUrl: uploadRes.secure_url,
      postId: saved._id,
    });

  } catch (err: any) {
    console.error("🔥 GENERATE ERROR:", err);

    return NextResponse.json(
      { error: err.message || "Failed to generate" },
      { status: 500 }
    );
  }
}