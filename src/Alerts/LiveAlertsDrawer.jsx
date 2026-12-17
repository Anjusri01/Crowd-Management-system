
import { useEffect } from "react";
import {
  X,
  Bell,
  ArrowDownToLine,
  ArrowUpFromLine,
  AlertTriangle,
  Clock,
  MapPin,
} from "lucide-react";

function LiveAlertDrawer({
  isOpen,
  onClose,
  alerts = [],
}) {
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const getAlertIcon = (type) => {
    if (type?.toLowerCase() === "entry") {
      return (
        <div className="alert-icon entry-icon">
          <ArrowDownToLine size={18} />
        </div>
      );
    }

    if (type?.toLowerCase() === "exit") {
      return (
        <div className="alert-icon exit-icon">
          <ArrowUpFromLine size={18} />
        </div>
      );
    }

    return (
      <div className="alert-icon warning-icon">
        <AlertTriangle size={18} />
      </div>
    );
  };

  const getSeverityClass = (severity) => {
    switch (severity?.toLowerCase()) {
      case "high":
        return "severity-high";
      case "medium":
        return "severity-medium";
      case "low":
        return "severity-low";
      default:
        return "severity-default";
    }
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return "Time unavailable";

    const date = new Date(timestamp);

    if (Number.isNaN(date.getTime())) {
      return "Time unavailable";
    }

    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  return (
    <>
      <div
        className="alert-overlay"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className="live-alert-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="alert-drawer-title"
      >
        {/* Drawer Header */}
        <div className="alert-drawer-header">
          <div className="alert-heading">
            <div className="bell-wrapper">
              <Bell size={21} />
              {alerts.length > 0 && (
                <span className="alert-count">
                  {alerts.length}
                </span>
              )}
            </div>

            <div>
              <h2 id="alert-drawer-title">Live Alerts</h2>
              <p>Real-time crowd activity</p>
            </div>
          </div>

          <button
            className="close-alert-btn"
            onClick={onClose}
            aria-label="Close alerts"
          >
            <X size={21} />
          </button>
        </div>

        {/* Live Status */}
        <div className="alert-live-status">
          <span className="live-indicator" />
          Live activity updates
        </div>

        {/* Alert List */}
        <div className="alert-list">
          {alerts.length === 0 ? (
            <div className="empty-alerts">
              <Bell size={38} />
              <h3>No alerts yet</h3>
              <p>
                Crowd entry and exit notifications will
                appear here when received.
              </p>
            </div>
          ) : (
            alerts.map((alert, index) => (
              <div
                className="alert-item"
                key={alert.id ?? `${alert.timestamp}-${index}`}
              >
                {getAlertIcon(alert.actionType)}

                <div className="alert-content">
                  <div className="alert-title-row">
                    <h3>
                      {alert.actionType
                        ? `${alert.actionType} detected`
                        : "Crowd activity"}
                    </h3>

                    <span
                      className={`severity-badge ${getSeverityClass(
                        alert.severity
                      )}`}
                    >
                      {alert.severity || "Info"}
                    </span>
                  </div>

                  <p className="alert-description">
                    {alert.message ||
                      `A ${alert.actionType || "crowd activity"} event was detected.`}
                  </p>

                  <div className="alert-metadata">
                    {alert.zone && (
                      <span>
                        <MapPin size={13} />
                        {alert.zone}
                      </span>
                    )}

                    <span>
                      <Clock size={13} />
                      {formatTime(alert.timestamp)}
                    </span>
                  </div>

                  {alert.site && (
                    <p className="alert-site">
                      Site: {alert.site}
                    </p>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        <div className="alert-drawer-footer">
          <span>
            Showing {alerts.length} alert
            {alerts.length !== 1 ? "s" : ""}
          </span>
        </div>
      </aside>
    </>
  );
}

export default LiveAlertDrawer;
