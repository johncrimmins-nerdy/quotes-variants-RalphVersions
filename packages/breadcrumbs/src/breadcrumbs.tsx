import clsx from 'clsx';

interface BreadCrumb {
  label: string;
  url?: string;
}

interface BreadcrumbsProps {
  breadCrumbItems: BreadCrumb[];
}

function Breadcrumbs({ breadCrumbItems }: BreadcrumbsProps) {
  return (
    <div className="w-full flex w-full flex">
      {breadCrumbItems.map((item, index) => {
        const last = index === breadCrumbItems.length - 1;
        const paddingClasses = breadCrumbItems.length > 1 ? 'px-2' : '';

        return (
          <div key={index}>
            <a className={clsx(last ? 'font-bold' : 'hover:underline')} href={item?.url}>
              {item.label}
            </a>
            {breadCrumbItems.length > 1 && !last ? (
              <span className={paddingClasses}>{'>'}</span>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

export default Breadcrumbs;
