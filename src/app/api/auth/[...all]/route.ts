import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";


//console.log('Auth handler created:', auth);
export const { POST, GET } = toNextJsHandler(auth);