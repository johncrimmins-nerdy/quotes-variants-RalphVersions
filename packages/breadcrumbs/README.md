# Breadcrumbs

Component for the breadcrumb navigation bar

example usage:

```tsx
import Breadcrumbs from './breadcrumbs';

const mockBreadCrumbs = [
  { label: 'Home', url: '/' },
  { label: 'Ohio', url: '/ohio-tutors' },
  { label: 'Cincinatti Tutors', url: '/cincinatti-tutors' },
];

<Breadcrumbs breadCrumbItems={mockBreadCrumbs} />;

```