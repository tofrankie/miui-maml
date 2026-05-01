export default {
  '*.{js,ts,jsx,tsx}': ['eslint --fix', 'prettier --write'],
  '*.{json,md,yaml,yml}': ['prettier --write'],
  '*.{html,css,scss}': ['prettier --write', 'stylelint --fix'],
}
