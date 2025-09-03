import { jwtDecode } from "jwt-decode";

export type DecodedToken = {
  id: string;
  name?: string;
  iat: number;
  exp: number;
};
export function decodeToken(t: string | undefined | null) {
  if (!t) return null;
  try {
    return jwtDecode<DecodedToken>(t);
  } catch {
    return null;
  }
}
