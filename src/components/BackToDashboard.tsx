import { memo } from "react";
import { Link } from "react-router-dom"
import { ROUTES } from "../constants";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons/faArrowLeft";



export const BackToDashboardButton: React.FC = memo(({}) => {
  return (
    <Link to={ROUTES.DASHBOARD} className="btn btn-outline-secondary">
      <FontAwesomeIcon icon={faArrowLeft} className="me-2" />
      Back to Dashboard
    </Link>
  );
});
