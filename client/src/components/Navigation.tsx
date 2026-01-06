import { Link } from "react-router-dom";
import { Card } from "../components/card";

export function Navigation() {
  return (
    <nav className="border-b z-50 shadow-lg rounded-full sticky top-5 mx-auto max-w-6xl w-11/12">
      <Card className="lg:p-0 lg:rounded-full rounded-full lg:shadow-lg shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex lg:flex-row flex-col gap-3 justify-between items-center lg:h-16">
            <div className="flex items-center space-x-4">
              <Link to="/">
                <img
                  src="/pic/image.png"
                  alt="Event App Logo"
                  className="w-8 h-8 rounded-full object-cover"
                />
              </Link>
              <Link
                to="/events"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Events
              </Link>
              <Link
                to="/about"
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                About
              </Link>
            </div>
          </div>
        </div>
      </Card>
    </nav>
  );
}
