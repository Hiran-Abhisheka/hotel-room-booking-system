// Hand-drawn inline SVG icons (1.5px stroke, round caps). They inherit
// currentColor and size from CSS, so there is no external icon package.
function base(props) {
  return {
    width: 20,
    height: 20,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    focusable: false,
    ...props,
  };
}

export function IconMenu(props) {
  return (
    <svg {...base(props)}>
      <path d="M4 7h16M4 12h16M4 17h16" />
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

export function IconSun(props) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4" />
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

export function IconCalendar(props) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
      <path d="M3.5 10h17M8 3v3.5M16 3v3.5" />
    </svg>
  );
}

export function IconUsers(props) {
  return (
    <svg {...base(props)}>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 19.5a5.5 5.5 0 0 1 11 0M16 5.8a2.8 2.8 0 0 1 0 5.4M17.5 14.5a5 5 0 0 1 3.5 5" />
    </svg>
  );
}

export function IconBed(props) {
  return (
    <svg {...base(props)}>
      <path d="M3 18V7.5M3 13h18v5M3 18h18M7.5 13V9.5h5A2.5 2.5 0 0 1 15 12v1" />
      <circle cx="7.5" cy="8" r="1.4" />
    </svg>
  );
}

export function IconWifi(props) {
  return (
    <svg {...base(props)}>
      <path d="M3 8.8a14 14 0 0 1 18 0M6.2 12.2a9.5 9.5 0 0 1 11.6 0M9.6 15.6a4.5 4.5 0 0 1 4.8 0" />
      <path d="M12 19h.01" />
    </svg>
  );
}

export function IconCoffee(props) {
  return (
    <svg {...base(props)}>
      <path d="M4 9.5h11.5V14a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9.5Z" />
      <path d="M15.5 10.5H18a2.2 2.2 0 0 1 0 4.4h-2.5M6.5 4.5v2M10 3.5v3M13.5 4.5v2" />
    </svg>
  );
}

export function IconCar(props) {
  return (
    <svg {...base(props)}>
      <path d="M4.5 15.5v-2.8l2-4.7h11l2 4.7v2.8M3.5 15.5h17v3h-17zM7 15.5v2.5M17 15.5v2.5" />
      <circle cx="7.5" cy="13" r="0.6" fill="currentColor" />
      <circle cx="16.5" cy="13" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function IconSpa(props) {
  return (
    <svg {...base(props)}>
      <path d="M12 19.5c-4 0-6.8-2.4-6.8-5.8 3.4 0 6.8 2 6.8 5.8ZM12 19.5c4 0 6.8-2.4 6.8-5.8-3.4 0-6.8 2-6.8 5.8Z" />
      <path d="M12 19.5c-1.8-3.1-1.8-6.2 0-9.5 1.8 3.3 1.8 6.4 0 9.5Z" />
    </svg>
  );
}

export function IconShield(props) {
  return (
    <svg {...base(props)}>
      <path d="M12 3.5 5 6.5v4.8c0 4.3 2.9 7.8 7 9.5 4.1-1.7 7-5.2 7-9.5V6.5l-7-3Z" />
      <path d="m9.2 12 2.1 2.1 4-4" />
    </svg>
  );
}

export function IconArrowUpRight(props) {
  return (
    <svg {...base(props)}>
      <path d="M7 17 17 7M8.5 7H17v8.5" />
    </svg>
  );
}

export function IconArrowLeft(props) {
  return (
    <svg {...base(props)}>
      <path d="M19 12H5M11.5 5.5 5 12l6.5 6.5" />
    </svg>
  );
}

export function IconArrowRight(props) {
  return (
    <svg {...base(props)}>
      <path d="M5 12h14M12.5 5.5 19 12l-6.5 6.5" />
    </svg>
  );
}

export function IconCheck(props) {
  return (
    <svg {...base(props)}>
      <path d="m4.5 12.5 4.8 4.8L19.5 7" />
    </svg>
  );
}

export function IconSearch(props) {
  return (
    <svg {...base(props)}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m19.5 19.5-3.6-3.6" />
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

export function IconMinus(props) {
  return (
    <svg {...base(props)}>
      <path d="M5 12h14" />
    </svg>
  );
}

export function IconEdit(props) {
  return (
    <svg {...base(props)}>
      <path d="M4.5 19.5h4.2L19.5 8.7 15.3 4.5 4.5 15.3v4.2Z" />
      <path d="m13.5 6.3 4.2 4.2" />
    </svg>
  );
}

export function IconTrash(props) {
  return (
    <svg {...base(props)}>
      <path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 12.5h9L17.5 7M10 11v5M14 11v5" />
    </svg>
  );
}

export function IconLogOut(props) {
  return (
    <svg {...base(props)}>
      <path d="M14.5 4.5H18a1.5 1.5 0 0 1 1.5 1.5v12a1.5 1.5 0 0 1-1.5 1.5h-3.5M10 16.5 5.5 12 10 7.5M5.5 12h10" />
    </svg>
  );
}

export function IconDashboard(props) {
  return (
    <svg {...base(props)}>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.6" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6" />
    </svg>
  );
}

export function IconLock(props) {
  return (
    <svg {...base(props)}>
      <rect x="5" y="10.5" width="14" height="9.5" rx="2.5" />
      <path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" />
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

export function IconEye(props) {
  return (
    <svg {...base(props)}>
      <path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
      <circle cx="12" cy="12" r="2.8" />
    </svg>
  );
}

export function IconEyeOff(props) {
  return (
    <svg {...base(props)}>
      <path d="m3.5 3.5 17 17M10.4 6.3A10 10 0 0 1 12 6c6 0 9.5 6 9.5 6a16 16 0 0 1-3 3.7M6.3 6.9A16.2 16.2 0 0 0 2.5 12S6 18 12 18c1.5 0 2.9-.3 4.1-.8" />
      <path d="M10 10a2.8 2.8 0 0 0 4 4" />
    </svg>
  );
}

export function IconPhone(props) {
  return (
    <svg {...base(props)}>
      <path d="M5.5 4.5h3.2l1.4 3.8-2 1.6a12 12 0 0 0 6 6l1.6-2 3.8 1.4v3.2a1.5 1.5 0 0 1-1.6 1.5A14.5 14.5 0 0 1 4 6.1 1.5 1.5 0 0 1 5.5 4.5Z" />
    </svg>
  );
}

export function IconMail(props) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <path d="m4.5 7 7.5 5.5L19.5 7" />
    </svg>
  );
}

export function IconMapPin(props) {
  return (
    <svg {...base(props)}>
      <path d="M12 20.5s6-5.2 6-10.2a6 6 0 1 0-12 0c0 5 6 10.2 6 10.2Z" />
      <circle cx="12" cy="10.3" r="2.2" />
    </svg>
  );
}

export function IconAlert(props) {
  return (
    <svg {...base(props)}>
      <path d="M12 4 21 19.5H3L12 4Z" />
      <path d="M12 9.5v4.5M12 16.8v.3" />
    </svg>
  );
}

export function IconInfo(props) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v4.5M12 8.2v.3" />
    </svg>
  );
}

export function IconChevronDown(props) {
  return (
    <svg {...base(props)}>
      <path d="m6.5 9.5 5.5 5.5 5.5-5.5" />
    </svg>
  );
}

export function IconTicket(props) {
  return (
    <svg {...base(props)}>
      <path d="M3.5 9a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2 2.8 2.8 0 0 0 0 5.6 2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2A2.8 2.8 0 0 0 3.5 9Z" />
      <path d="M12 7v9.6" strokeDasharray="2 3" />
    </svg>
  );
}
