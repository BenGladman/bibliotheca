import logoUrl from "../assets/logo.svg";
import transitionCss from "./view-transition.css?raw";

export function Head() {
  return (
    <>
      <link rel="icon" href={logoUrl} />
      <style>{transitionCss}</style>
    </>
  );
}
