/** Correctness rules plus one house rule: every value comes from a token. No formatting rules. */
export default {
  rules: {
    'block-no-empty': true,
    'color-no-invalid-hex': true,
    'declaration-block-no-duplicate-properties': [true, { ignore: ['consecutive-duplicates-with-different-syntaxes'] }],
    'declaration-block-no-shorthand-property-overrides': true,
    'declaration-no-important': true,
    'font-family-no-missing-generic-family-keyword': true,
    'function-calc-no-unspaced-operator': true,
    'keyframe-declaration-no-important': true,
    'media-feature-name-no-unknown': true,
    'no-duplicate-at-import-rules': true,
    'no-duplicate-selectors': true,
    'no-invalid-double-slash-comments': true,
    'property-no-unknown': true,
    'selector-pseudo-class-no-unknown': true,
    'selector-pseudo-element-no-unknown': true,
    'selector-type-no-unknown': true,
    'unit-no-unknown': true,

    'color-no-hex': true,
    'color-named': 'never',
    'function-disallowed-list': ['rgb', 'rgba', 'hsl', 'hsla', 'hwb', 'lab', 'lch', 'oklab', 'oklch'],
    'unit-disallowed-list': [['px', 'ms', 's'], { ignoreMediaFeatureNames: { px: ['min-width', 'max-width', 'width'] } }],
    // Motion comes from duration and easing tokens: no "all", no browser keyword curves.
    'declaration-property-value-disallowed-list': {
      '/^transition(-property)?$/': [/\ball\b/],
      '/^(transition|animation)(-timing-function)?$/': [/(^|[\s,])(ease|ease-in|ease-out|ease-in-out|linear|step-start|step-end)(?=$|[\s,])/],
    },
  },
};
