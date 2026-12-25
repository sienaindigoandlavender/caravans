// Home is caravans.slowmorocco.com.
export default { async redirects() { return [
  { source: "/:path*", has: [{ type: "host", value: "caravans-jacquelines-projects-247e89bc.vercel.app" }], destination: "https://caravans.slowmorocco.com/:path*", permanent: true },
  { source: "/place", destination: "/the-stops", permanent: true },
  { source: "/contact", destination: "https://www.slowmorocco.com/contact", permanent: true },
]; } };
