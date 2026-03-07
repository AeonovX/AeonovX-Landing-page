import React, { useEffect } from 'react';
import LegalPageLayout from '../../components/aeonovx/LegalPageLayout';

const PrivacyPolicy = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <LegalPageLayout title="Privacy Policy" effectiveDate="7 March 2026">
            <p className="text-xl mb-12">
                This Privacy Policy explains how AeonovX SIA ("AeonovX", "we", "us", "our") collects, uses, stores, and protects personal data when you visit and use the website aeonovx.com. It has been prepared in accordance with the General Data Protection Regulation ("GDPR") and applicable Latvian data protection law.
            </p>

            <h2>Introduction and Identity of the Data Controller</h2>
            <p>
                AeonovX SIA is the data controller for all personal data processed through the Website.
            </p>
            <ul>
                <li><strong>Legal name:</strong> AeonovX SIA</li>
                <li><strong>Registration number:</strong> 40203665505</li>
                <li><strong>Registered address:</strong> Riga, Latvia, European Union</li>
                <li><strong>Contact email:</strong> info@aeonovx.com</li>
                <li><strong>Supervisory authority:</strong> Datu valsts inspekcija (DVI) — www.dvi.gov.lv</li>
            </ul>

            <h2>Scope and Purpose of This Policy</h2>
            <p>
                This Privacy Policy applies exclusively to the website aeonovx.com and all pages hosted under this domain. It does not apply to any products or services developed by AeonovX SIA, which operate under their own separate privacy policies.
            </p>
            <p>
                aeonovx.com is a company information website. It does not host user accounts, does not process payments, and does not operate any service platform.
            </p>

            <h2>What Personal Data We Collect and How</h2>
            <p>Given the nature of the Website, we collect data only in the following circumstances:</p>

            <h3>Data you provide voluntarily</h3>
            <p>When you send us an email at info@aeonovx.com, you voluntarily provide us with personal data. We do not operate a contact form.</p>

            <h3>Data collected automatically</h3>
            <p>
                Our web hosting infrastructure may automatically record standard server log data (IP address, date/time, browser type, OS). We do not actively review or process this data for any other purpose. We do not use website analytics tools on this Website.
            </p>

            <h3>Data we do not collect</h3>
            <p>We explicitly confirm that aeonovx.com does not collect names, payment data, location data, behavioural data, or any special categories of personal data.</p>

            <h2>Legal Bases for Processing</h2>
            <p>Under GDPR, the lawful bases applicable to our processing are:</p>
            <ul>
                <li><strong>Email correspondence:</strong> Legitimate interests (Article 6(1)(f) GDPR)</li>
                <li><strong>Server log data:</strong> Legitimate interests (Article 6(1)(f) GDPR)</li>
                <li><strong>Legal compliance:</strong> Legal obligation (Article 6(1)(c) GDPR)</li>
            </ul>

            <h2>Data Sharing and Recipients</h2>
            <p>AeonovX SIA does not sell, rent, or trade personal data. We share personal data only with our hosting and infrastructure provider, to comply with legal requirements, or to protect our rights.</p>

            <h2>Your Rights Under GDPR</h2>
            <p>As a data subject located in the EU/EEA, you have the rights of access (Art. 15), rectification (Art. 16), erasure (Art. 17), restriction (Art. 18), portability (Art. 20), objection (Art. 21), and the right to withdraw consent or lodge a complaint with the Datu valsts inspekcija (DVI).</p>

            <h2>Contact</h2>
            <p>
                If you have any questions or concerns regarding this Privacy Policy, please contact us at <strong>info@aeonovx.com</strong>.
            </p>
        </LegalPageLayout>
    );
};

export default PrivacyPolicy;
