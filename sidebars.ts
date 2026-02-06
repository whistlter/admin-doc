import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    'intro',

    // --- Product (highest level) ---
    {
      type: 'category',
      label: 'Product',
      collapsed: false,
      items: [
        'product/feature-overview',
        'product/dashboard',
        'product/user-management',
        'product/community-management',
        'product/content-moderation',
        'product/activity-logs',
        'product/user-journeys',
        'product/business-rules',
      ],
    },

    // --- QA ---
    {
      type: 'category',
      label: 'QA & Testing',
      collapsed: false,
      items: [
        'qa/user-flows',
        'qa/error-states',
        'qa/testing-guide',
      ],
    },

    // --- Technical ---
    {
      type: 'category',
      label: 'Technical',
      collapsed: false,
      items: [
        'getting-started',
        {
          type: 'category',
          label: 'Architecture',
          items: [
            'architecture/project-structure',
            'architecture/state-management',
            'architecture/routing',
          ],
        },
        {
          type: 'category',
          label: 'Features',
          items: [
            'features/authentication',
            'features/dashboard',
            'features/users',
            'features/communities',
            'features/moderation',
          ],
        },
        {
          type: 'category',
          label: 'Components',
          items: [
            'components/button',
            'components/table',
            'components/modal',
            'components/form-input',
            'components/pagination',
            'components/file-upload',
            'components/filter',
            'components/toast',
          ],
        },
        {
          type: 'category',
          label: 'API Reference',
          items: [
            'api/axios-setup',
            'api/hooks',
            'api/endpoints',
          ],
        },
        {
          type: 'category',
          label: 'Guides',
          items: [
            'guides/contributing',
            'guides/error-handling',
          ],
        },
        'environment',
      ],
    },
  ],
};

export default sidebars;
