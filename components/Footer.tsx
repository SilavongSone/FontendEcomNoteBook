import { BookOpen } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t bg-card mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            <span className="font-semibold text-foreground">NotebookPro</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2025 NotebookPro. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
