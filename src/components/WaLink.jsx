import { forwardRef } from "react";
import { wa, GENERIC_MESSAGE } from "../config";

const WaLink = forwardRef(function WaLink(
  { msg = GENERIC_MESSAGE, className = "", children, ...rest },
  ref
) {
  return (
    <a ref={ref} className={className} href={wa(msg)} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
});

export default WaLink;
