import cx from 'clsx'

export const typeStyles = {
  manrope: 'font-manrope font-extrabold tracking-manrope'
}

export const sectionHeadingStyles = {
  root: cx(
    'SectionHeading__root',
    'col-span-full mt-12 mb-6 flex items-center justify-between text-xl text-heading',
    typeStyles.manrope
  ),
  link: cx(
    'SectionHeading__link',
    'inline-flex items-center gap-[8px] rounded-full border border-border-strong px-[14px] py-[6px] no-underline',
    'text-sm font-normal text-primary transition-colors duration-100 ease-linear',
    'hover:border-primary-solid hover:bg-primary-solid hover:text-primary-foreground',
    'focus-visible:border-primary-solid focus-visible:bg-primary-solid focus-visible:text-primary-foreground',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'
  ),
  icon: 'SectionHeading__icon -ml-1 -mr-1 flex items-center'
}
