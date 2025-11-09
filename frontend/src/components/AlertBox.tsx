// AlertBox.tsx
import { useState, forwardRef, useImperativeHandle } from "react";
import Alert from "./alert";

export interface AlertItem {
    id: string; // เปลี่ยนเป็น string
    type: "success" | "info" | "warning" | "failed" | "error";
    message: string;
    duration?: number;
}

export interface AlertBoxHandle {
    addAlert: (alert: Omit<AlertItem, "id">) => void;
}

const AlertBox = forwardRef<AlertBoxHandle>((_, ref) => {
    const [alerts, setAlerts] = useState<AlertItem[]>([]);

    const addAlert = (alert: Omit<AlertItem, "id">) => {
        const id = crypto.randomUUID(); // ใช้ UUID ให้ไม่ซ้ำ
        setAlerts(prev => [{ ...alert, id }, ...prev]);
    };

    const removeAlert = (id: string) =>
        setAlerts(prev => prev.filter(a => a.id !== id));

    useImperativeHandle(ref, () => ({ addAlert }));

    return (
        <div className="fixed top-5 right-5 z-50 flex flex-col-reverse gap-2">
            {alerts.map(alert => (
                <Alert
                    key={alert.id}
                    type={alert.type}
                    message={alert.message}
                    duration={alert.duration}
                    onHidden={() => removeAlert(alert.id)}
                />
            ))}
        </div>
    );
});

export default AlertBox;
