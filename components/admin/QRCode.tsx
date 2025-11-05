
import React from 'react';
import { QRCodeSVG } from 'qrcode.react';

interface QRCodeProps {
    url: string;
}

const QRCode: React.FC<QRCodeProps> = ({ url }) => {
    const fullUrl = `${window.location.origin}${window.location.pathname}#${url}`;
    return (
        <div className="p-2 border rounded-lg inline-block bg-white">
            <QRCodeSVG value={fullUrl} size={128} />
        </div>
    );
};

export default QRCode;
