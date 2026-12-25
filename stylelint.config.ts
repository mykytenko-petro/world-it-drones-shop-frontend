import propertyGroups from 'stylelint-config-recess-order/groups';

export default {
  extends: ['stylelint-config-recess-order'],
  rules: {
    'order/properties-order': propertyGroups.map((group) => ({
      ...group,
      emptyLineBefore: 'always',
      noEmptyLineBetween: true,
    })),
    'declaration-empty-line-before': null,
  },
};
