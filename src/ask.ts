import { createInterface } from 'readline';

/**
 * Prompts the user with a question and returns a promise resolving with the answer.
 * A default answer can be provided which will be suggested to the user.
 */
export default async function ask(question: string, defaultAnswer?: string): Promise<string> {
  question = question.trim();
  const readline = createInterface({ input: process.stdin, output: process.stdout });

  return new Promise<string>((resolve) => {
    readline.question(
      defaultAnswer ? `${question} (${defaultAnswer}) ` : `${question} `,
      (response) => resolve(response || defaultAnswer)
    );
  }).finally(() => {
    readline.close();
  });
}
