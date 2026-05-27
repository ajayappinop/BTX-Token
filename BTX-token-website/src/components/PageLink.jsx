import { Link } from 'react-router-dom';

/**
 * Navigates to another route with a full page load (browser refresh).
 * Use react-router Link only for same-page hash anchors (#section).
 */
export const PageLink = ({ to, className, children, ...rest }) => {
  const href = typeof to === 'string' ? to : to?.pathname ?? '/';

  if (href.startsWith('#')) {
    return (
      <Link to={href} className={className} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={className} {...rest}>
      {children}
    </a>
  );
};

export default PageLink;
