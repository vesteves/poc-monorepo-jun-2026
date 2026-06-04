import { render } from '@testing-library/react';

import PocMonorepoSharedUi from './shared-ui';

describe('PocMonorepoSharedUi', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<PocMonorepoSharedUi />);
    expect(baseElement).toBeTruthy();
  });
});
