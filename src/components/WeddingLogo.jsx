import EngagementRing from './EngagementRing'

export default function WeddingLogo() {
  return (
    <svg className="wedding-logo" viewBox="0 0 1240 1150" fill="none" stroke="currentColor"
      role="img" aria-label="Monogram Milice i Dušana">
      <path d="M483 151a470 470 0 1 0 274 0" strokeWidth="10" />
      <g transform="translate(620 137) scale(3.55) translate(-33 -38)" strokeWidth="2.3">
        <EngagementRing />
      </g>
      <g fill="currentColor" stroke="none">
        <circle cx="517" cy="140" r="10" />
        <circle cx="723" cy="140" r="10" />
        {/* Roman M */}
        <path d="M300 285H427L546 548 662 285H768V293Q710 293 710 343V629Q710 677 768 677V686H562V677Q619 677 619 629V409L492 692H486L371 341V617Q371 677 430 677V686H296V677Q357 677 357 617V350Q357 293 300 293Z" />
        {/* Swash D */}
        <path fillRule="evenodd" stroke="var(--paper)" strokeWidth="4" paintOrder="stroke"
          d="M824 514C762 522 720 631 656 749C569 913 510 954 447 954C362 954 388 840 508 840C625 840 705 937 824 897C1000 839 1055 500 753 493C482 485 330 758 477 758C584 758 672 667 759 667C818 667 811 721 791 745Q788 767 806 752C846 692 804 652 753 655C642 662 567 744 477 744C357 744 508 503 746 504C964 504 907 886 763 897C680 903 603 827 507 827C362 827 337 967 447 967C598 967 676 852 742 696C794 573 795 531 824 514Z" />
      </g>
    </svg>
  )
}
