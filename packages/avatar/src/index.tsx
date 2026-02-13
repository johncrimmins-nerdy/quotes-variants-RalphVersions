'use client';

import Badge from '@mui/material/Badge';
import clsx from 'clsx';
import Image from 'next/image';
import { ComponentProps, HTMLAttributes, PropsWithChildren, useState } from 'react';
import avatarLogo from './avatar-vt-logo.svg';
import CertifiedRibbon from './certified-ribbon.svg?svgr';
import * as styles from './index.css';

type AvatarImageProps = PropsWithChildren<
  {
    ImageProps?: ComponentProps<typeof Image>;
    alt?: string;
    size?: number;
    src?: string;
    username?: string;
  } & HTMLAttributes<HTMLDivElement>
>;

const getInitials = (userName: string) =>
  userName
    .split(' ')
    .slice(0, 2)
    .map((name) => name[0].toUpperCase())
    .join('');

const AvatarImage = ({
  alt,
  children,
  className,
  ImageProps,
  size = 72,
  src,
  style,
  username,
  ...props
}: AvatarImageProps) => {
  const [isErrored, setIsErrored] = useState(!src && !username && !children);
  if (username) children = getInitials(username);

  return (
    <div
      className={clsx(isErrored ? styles.avatarErrored : styles.avatar, className)}
      style={{ width: size, height: size, ...style }}
      {...props}
    >
      {src ? (
        <Image
          alt={alt}
          className={styles.avatarImg}
          height={size}
          loading="lazy"
          onError={() => setIsErrored(true)}
          src={isErrored ? avatarLogo : src}
          unoptimized
          width={size}
          {...ImageProps}
        />
      ) : (
        children
      )}
    </div>
  );
};

interface AvatarProps extends AvatarImageProps {
  BadgeProps?: ComponentProps<typeof Badge>;
  checkmark?: boolean;
}

function Avatar({ checkmark = false, BadgeProps, ...props }: AvatarProps) {
  return checkmark ? (
    <Badge
      anchorOrigin={{ horizontal: 'right', vertical: 'top' }}
      badgeContent={<CertifiedRibbon />}
      overlap="circular"
      title="checkmark"
      {...BadgeProps}
    >
      <AvatarImage {...props} />
    </Badge>
  ) : (
    <AvatarImage {...props} />
  );
}

export default Avatar;
