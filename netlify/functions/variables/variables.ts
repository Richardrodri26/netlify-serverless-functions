import type { Context } from "@netlify/functions";

export default async (req: Request, context: Context) => {

  const myImportantVariable = process.env.MY_IMPORTANT_VARIABLE;

  if (!myImportantVariable) {
    throw "MY_IMPORTANT_VARIABLE is not defined"
  }

  console.log('Hello world');

  return new Response(JSON.stringify({ myImportantVariable }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  })
}