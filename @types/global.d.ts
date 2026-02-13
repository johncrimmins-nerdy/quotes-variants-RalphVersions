declare module '*navbar.en.yml' {
  const en: {
    vt_client_navbar?: NavigationMenu;
    vt_freemium_navbar?: NavigationMenu;
    vt_membership_navbar_standard_subjects?: NavigationMenu;
    vt_organic_navbar?: NavigationMenu;
    vt_student_navbar?: NavigationMenu;
  };

  export { en };
}

declare module '*.en.yml' {
  const en: any;
  export { en };
}

declare module '*.en-ca.yml' {
  const en_ca: any;
  export { en_ca };
}

declare module '*.en-gb.yml' {
  const en_gb: any;
  export { en_gb };
}

declare module '*.html' {
  const html: any;
  export default html;
}

declare module '*.css';

declare module '!!raw-loader!*' {
  const contents: string;
  export default contents;
}

declare module '*.svg?svgr';
