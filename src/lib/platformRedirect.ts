export function redirectToConsole(location: Pick<Location, "replace">): void {
  // Never forward platform paths, queries, or fragments to the external site.
  location.replace("https://netops-console.com/");
}