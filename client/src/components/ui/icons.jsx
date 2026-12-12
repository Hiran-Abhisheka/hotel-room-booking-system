// Hand-drawn inline SVG icons. They inherit currentColor and size from CSS,
// so there is no icon font or icon package anywhere in the project.
function base(props) {
  return {
    width: 24,
    height: 24,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    focusable: false,
    ...props,
  };
}

export function IconSun(props) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
    </svg>
  );
}

export function IconMoon(props) {
  return (
    <svg {...base(props)}>
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
    </svg>
  );
}

export function IconMenu(props) {
  return (
    <svg {...base(props)}>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

export function IconClose(props) {
  return (
    <svg {...base(props)}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function IconSearch(props) {
  return (
    <svg {...base(props)}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export function IconCalendar(props) {
  return (
    <svg {...base(props)}>
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  );
}

export function IconUsers(props) {
  return (
    <svg {...base(props)}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 20a5.5 5.5 0 0 1 11 0M16 5.2a3 3 0 0 1 0 5.6M17.5 14.4A5.5 5.5 0 0 1 21 20" />
    </svg>
  );
}

export function IconBed(props) {
  return (
    <svg {...base(props)}>
      <path d="M3 18V7m0 6h18v5M3 18h18M21 13v5M7 13V9h5a3 3 0 0 1 3 3v1" />
      <circle cx="7" cy="8" r="1.6" />
    </svg>
  );
}

export function IconStar(props) {
  return (
    <svg {...base(props)} fill="currentColor" stroke="none">
      <path d="m12 3.6 2.5 5.1 5.6.8-4 4 1 5.6-5.1-2.7-5 2.7 1-5.6-4.1-4 5.6-.8Z" />
    </svg>
  );
}

export function IconCheck(props) {
  return (
    <svg {...base(props)}>
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

export function IconAlert(props) {
  return (
    <svg {...base(props)}>
      <path d="M12 3.5 22 20H2L12 3.5Z" />
      <path d="M12 9.5v4.5M12 17.2v.3" />
    </svg>
  );
}

export function IconInfo(props) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8v.3" />
    </svg>
  );
}

export function IconArrowRight(props) {
  return (
    <svg {...base(props)}>
      <path d="M4 12h15M13 5l7 7-7 7" />
    </svg>
  );
}

export function IconPlus(props) {
  return (
    <svg {...base(props)}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function IconEdit(props) {
  return (
    <svg {...base(props)}>
      <path d="M4 20h4.5L20 8.5 15.5 4 4 15.5V20Z" />
      <path d="m13.5 6 4.5 4.5" />
    </svg>
  );
}

export function IconTrash(props) {
  return (
    <svg {...base(props)}>
      <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />
    </svg>
  );
}

export function IconLogOut(props) {
  return (
    <svg {...base(props)}>
      <path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 17l-5-5 5-5M5 12h11" />
    </svg>
  );
}

export function IconDashboard(props) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.6" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.6" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.6" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.6" />
    </svg>
  );
}

export function IconTicket(props) {
  return (
    <svg {...base(props)}>
      <path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 3 3 0 0 0 0 6 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 3 3 0 0 0 0-6Z" />
      <path d="M12 7v10" strokeDasharray="2 3" />
    </svg>
  );
}

export function IconShield(props) {
  return (
    <svg {...base(props)}>
      <path d="M12 3 5 6v5c0 4.5 3 8.2 7 10 4-1.8 7-5.5 7-10V6l-7-3Z" />
      <path d="m9 12 2.2 2.2L15.5 10" />
    </svg>
  );
}

export function IconChevronDown(props) {
  return (
    <svg {...base(props)}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function IconWifi(props) {
  return (
    <svg {...base(props)}>
      <path d="M2.5 8.5a15 15 0 0 1 19 0M6 12a10 10 0 0 1 12 0M9.5 15.5a4.5 4.5 0 0 1 5 0" />
      <path d="M12 19h.01" />
    </svg>
  );
}

export function IconCoffee(props) {
  return (
    <svg {...base(props)}>
      <path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z" />
      <path d="M16 10h2.5a2.5 2.5 0 0 1 0 5H16M6 4v2M10 3v3M14 4v2" />
    </svg>
  );
}

export function IconCar(props) {
  return (
    <svg {...base(props)}>
      <path d="M4 16v-3l2-5h12l2 5v3" />
      <path d="M3 16h18v3H3zM7 16v2M17 16v2" />
      <circle cx="7.5" cy="13.5" r="0.6" fill="currentColor" />
      <circle cx="16.5" cy="13.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function IconSpa(props) {
  return (
    <svg {...base(props)}>
      <path d="M12 20c-4 0-7-2.5-7-6 3.5 0 7 2 7 6ZM12 20c4 0 7-2.5 7-6-3.5 0-7 2-7 6Z" />
      <path d="M12 20c-2-3.2-2-6.4 0-10 2 3.6 2 6.8 0 10ZM12 10c2.4 1.6 4 4 4 7M12 10c-2.4 1.6-4 4-4 7" />
    </svg>
  );
}

export function IconEye(props) {
  return (
    <svg {...base(props)}>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function IconEyeOff(props) {
  return (
    <svg {...base(props)}>
      <path d="M3 3l18 18M10.6 6.1A9.8 9.8 0 0 1 12 6c6 0 9.5 6 9.5 6a17 17 0 0 1-3.2 3.8M6.2 6.7A17 17 0 0 0 2.5 12S6 18 12 18a9.7 9.7 0 0 0 4.2-.9" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </svg>
  );
}
