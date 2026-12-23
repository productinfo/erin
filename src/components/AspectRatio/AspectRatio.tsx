import React, { FC, memo } from 'react';
import './AspectRatio.scss';

interface Props {
  src: string,
  isActive?: boolean,
  handleClick?: () => void
}

const AspectRatio: FC<Props> = memo(({
  src, isActive = false, handleClick,
}: Props) => (
  <div
    className={`aspect-ratio ${isActive && 'active'}`}
    role="presentation"
    onClick={handleClick}
    onKeyDown={handleClick}
  >
    <div className="transparent" />
    <div className="container">
      <img className="aspect-image" src={src} alt="wallpaper" />
    </div>
  </div>
));

export default AspectRatio;
