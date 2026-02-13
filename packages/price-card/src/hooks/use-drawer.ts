import { useCallback, useState } from 'react';

const useDrawer = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);
  return { isDrawerOpen, openDrawer, closeDrawer };
};

export default useDrawer;
