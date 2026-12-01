import React, { useContext, useEffect } from 'react';
import adminContext from '../../Context/AdminContext/AdminContext';

function Alert() {
    const context = useContext(adminContext);
    const { Alert, hideAlert } = context;

    useEffect(() => {
        if (Alert) {
            setTimeout(() => {
                hideAlert();
            }, 2500);
        };
        // eslint-disable-next-line
    }, [Alert]);

    const capitalize = (word) => {
        const lower = word.toLowerCase();
        return lower.charAt(0).toUpperCase() + lower.slice(1);
    }
    return (
        <>
            <div style={{ height: '50px' }}>
                {Alert && <div className={`alert alert-${Alert.Type} alert-dismissible fade show`} role="alert">
                    <strong>{capitalize(Alert.Type)}</strong>: {Alert.message}
                </div>}
            </div>
        </>
    )
}

export default Alert