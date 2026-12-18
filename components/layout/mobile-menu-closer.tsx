"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Makes sure the popover menu is closed (and the page scroll lock released)
 * when a link inside it is followed. Without this, navigating while the
 * popover is open can leave the new page unscrollable on mobile browsers.
 */
export function MobileMenuCloser({ menuId }: { menuId: string }) {
  const pathname = usePathname();

  useEffect(() => {
    const menu = document.getElementById(menuId);

    const close = () => {
      if (menu?.matches(":popover-open")) menu.hidePopover();
    };

    const onClick = (e: MouseEvent) => {
      if ((e.target as Element).closest("a[href]")) close();
    };

    menu?.addEventListener("click", onClick);
    close();

    return () => {
      menu?.removeEventListener("click", onClick);
      close();
    };
  }, [menuId, pathname]);

  return null;
}
