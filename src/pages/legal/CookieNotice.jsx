import React, { useEffect } from 'react';
import LegalPageLayout from '../../components/aeonovx/LegalPageLayout';

const CookieNotice = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <LegalPageLayout title="Cookie Notice" effectiveDate="7 March 2026">
            <p className="text-xl mb-12">
                This Cookie Notice explains how aeonovx.com uses cookies and similar technologies, in accordance with the EU ePrivacy Directive (2002/58/EC as amended), GDPR, and applicable Latvian law.
            </p>

            <h2>What Are Cookies</h2>
            <p>
                Cookies are small text files placed on your device (computer, tablet, or mobile phone) when you visit a website. They allow the website or third-party services to recognise your device and store certain information about your visit. Similar technologies include local storage, session storage, and pixel tags.
            </p>

            <h2>Our Current Cookie Usage</h2>
            <p>
                aeonovx.com currently uses only strictly necessary technical cookies and local storage. We do not use analytics cookies, advertising cookies, social media tracking cookies, or any third-party tracking technologies.
            </p>

            <div className="overflow-x-auto my-8 border border-white/10 rounded-none bg-white/5">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-white/10 text-white/50 text-sm uppercase tracking-wider">
                            <th className="p-4 font-normal">Name</th>
                            <th className="p-4 font-normal">Type</th>
                            <th className="p-4 font-normal">Purpose</th>
                            <th className="p-4 font-normal">Duration</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="p-4 font-mono text-sm border-b border-white/5">ax_cookie_consent</td>
                            <td className="p-4 border-b border-white/5">Local Storage</td>
                            <td className="p-4 border-b border-white/5">Stores your cookie consent preference (accepted or declined) to avoid showing the consent notice on every visit</td>
                            <td className="p-4 border-b border-white/5">Persistent until cleared</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <p>
                The <code>ax_cookie_consent</code> value is stored in your browser's local storage, not as a traditional cookie. It contains only your consent decision (the values "accepted" or "rejected") and no personal identifiers. It is a strictly necessary operational function of the Website's consent mechanism.
            </p>

            <h2>No Analytics or Tracking</h2>
            <p>
                We explicitly confirm that aeonovx.com does not currently use any analytics tools, tracking scripts, advertising pixels, or third-party cookies. There are no Google Analytics, Facebook Pixel, LinkedIn Insight Tag, or similar technologies present on this Website.
            </p>
            <p>
                No data about your browsing behaviour, device, or location is collected by or shared with any third-party analytics or advertising platform through this Website.
            </p>

            <h2>Future Use of Analytics</h2>
            <p>
                AeonovX SIA may in the future implement a privacy-respecting analytics solution (such as Google Analytics 4) to understand how visitors use the Website. If and when this is implemented, this Cookie Notice will be updated and explicit consent will be requested.
            </p>

            <h2>Managing Cookies</h2>
            <p>
                You can control and delete cookies and local storage through your browser settings. Please note that clearing browser data will delete the <code>ax_cookie_consent</code> value, and if a consent banner is present, it will appear again on your next visit.
            </p>

            <h2>Contact</h2>
            <p>
                For any questions about our use of cookies, please contact us at <strong>info@aeonovx.com</strong>.
            </p>
        </LegalPageLayout>
    );
};

export default CookieNotice;
