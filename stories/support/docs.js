// A component's README is its docs page; its H1 repeats the story title Storybook already shows.
export const docsFrom = (readme) => ({ docs: { description: { component: readme.replace(/^# .*\n+/, '') } } });
