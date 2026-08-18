// Categorias predefinidas
export type Categoria =
  | "Alimentação"
  | "Transporte"
  | "Lazer"
  | "Saúde"
  | "Outros";

export const CATEGORIAS: readonly Categoria[] = [
  "Alimentação",
  "Transporte",
  "Lazer",
  "Saúde",
  "Outros",
] as const;

// Interface para uma despesa
export interface Despesa {
  id: string;
  titulo: string;
  valor: number;
  categoria: Categoria;
}
