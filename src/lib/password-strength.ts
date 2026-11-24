import { ZxcvbnFactory } from "@zxcvbn-ts/core";
import * as common from "@zxcvbn-ts/language-common";
import * as en from "@zxcvbn-ts/language-en";

const passwordChecker = new ZxcvbnFactory({
  dictionary: {
    ...common.dictionary,
    ...en.dictionary,
  },
  graphs: common.adjacencyGraphs,
  translations: en.translations,
});

export function checkPasswordStrength(password: string): number {
  if (!password) return 0;

  return passwordChecker.check(password).score;
}
