function Footer() {
  return (
    <footer className="border-t border-gray-700 bg-[#0d0d0d]/90 px-4 py-6 text-sm text-gray-500 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl text-center">
        © {new Date().getFullYear()} Prompt Genie. Built with React, TypeScript, Tailwind, Express, and Gemini API.
      </div>
    </footer>
  );
}

export default Footer;
