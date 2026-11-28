function translatePigLatin(str) {
  // 1. Check if the word starts with a vowel
  // ^[aeiou] matches a, e, i, o, u at the beginning of the string
  const vowelRegex = /^[aeiou]/i;
  if (vowelRegex.test(str)) {
    return str + "way";
  }

  // 2. Check if the word has no vowels at all
  // [aeiou] looks for any vowel anywhere in the string
  const hasVowelsRegex = /[aeiou]/i;
  if (!hasVowelsRegex.test(str)) {
    return str + "ay";
  }

  // 3. Handle words starting with a consonant or consonant cluster
  // ^[^aeiou]+ matches one or more characters that are NOT vowels at the start
  const consonantRegex = /^[^aeiou]+/i;
  
  // Extract the consonant cluster (e.g., "gl" from "glove")
  const consonants = str.match(consonantRegex)[0];
  
  // Remove the consonant cluster from the original string
  const restOfWord = str.slice(consonants.length);

  // Move the consonants to the end and add "ay"
  return restOfWord + consonants + "ay";
}