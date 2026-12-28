/**
 * ABOUT US — owner spotlight
 * While `name` is empty the heading reads "Meet the Family". While `bio` is
 * empty the site shows "Bio coming soon" in its place.
 */
export const owner = {
  name: "",
  role: "The family behind Kettle King of Nevada",
  /** One string per paragraph. */
  bio: [
    "What started as a side job became a leap of faith. After working 60-plus hours a week and missing out on valuable family time, I decided to trade long workweeks for a more meaningful life.",
    "Today, I have the privilege of working alongside my wife and son, creating high-quality, handcrafted kettle corn. It’s been an incredible journey, and I wouldn’t change a thing.",
    "Kettle King is more than a business — it’s our family’s passion, our dream, and our way of life.",
  ] as string[],
  /** Closing line, shown in the script font under the bio. */
  tagline: "Handcrafted with pride. Popped with passion. Built on family.",
  /** Photo in /public, e.g. "/images/about/owner.webp". */
  photo: "/images/about/kettle-king-family.webp",
};
