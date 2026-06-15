export type FieldKind = "text" | "image";

export interface FieldType {
  id: string;
  key: string;
  type: FieldKind;
  x: number;
  y: number;
  fontSize: number;
  color: string;
  width?: number;
  height?: number;
}