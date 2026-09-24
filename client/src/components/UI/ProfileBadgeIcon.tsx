import React from 'react';

export type ProfileBadgeIconId = 'strengths' | 'risks';

interface ProfileBadgeIconProps {
  iconId: ProfileBadgeIconId;
  size?: number;
  className?: string;
}

export const ProfileBadgeIcon: React.FC<ProfileBadgeIconProps> = ({
  iconId,
  size = 34,
  className,
}) => {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 34 34',
    fill: 'none' as const,
    xmlns: 'http://www.w3.org/2000/svg',
    className,
    'aria-hidden': true,
  };

  switch (iconId) {
    case 'strengths':
      return (
        <svg {...common}>
          <path
            d="M5.35935 4.00331L17 1.4165L28.6406 4.00331C29.2889 4.14736 29.75 4.72225 29.75 5.38624V19.5341C29.75 22.3761 28.3296 25.0301 25.9649 26.6065L17 32.5832L8.03505 26.6065C5.67036 25.0301 4.25 22.3761 4.25 19.5341V5.38624C4.25 4.72225 4.71117 4.14736 5.35935 4.00331ZM18.4167 14.1665V7.08317L11.3333 16.9998H15.5833V24.0832L22.6667 14.1665H18.4167Z"
            fill="currentColor"
          />
        </svg>
      );

    case 'risks':
      return (
        <svg {...common}>
          <path
            d="M22.5759 3.54297L30.4597 11.4267V22.5759L22.5759 30.4597H11.4267L3.54297 22.5759V11.4267L11.4267 3.54297H22.5759ZM15.5835 21.2502V24.0835H18.4169V21.2502H15.5835ZM15.5835 9.91692V18.4169H18.4169V9.91692H15.5835Z"
            fill="currentColor"
          />
        </svg>
      );

    default:
      return null;
  }
};