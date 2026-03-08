import React, { useEffect } from 'react';
import LegalPageLayout from '../../components/aeonovx/LegalPageLayout';

const LegalNotice = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <LegalPageLayout title="Legal Notice" effectiveDate="7 March 2026">
            <p className="text-xl mb-12">
                This Legal Notice contains the mandatory company identification information required to be publicly disclosed by AeonovX SIA in accordance with EU e-commerce transparency requirements, the Latvian Commercial Law, and the Latvian Information Society Services Law.
            </p>

            <h2>Company Identification</h2>
            <ul>
                <li><strong>Legal name:</strong> AeonovX SIA</li>
                <li><strong>Legal form:</strong> SIA — Sabiedriba ar ierobezotu atbildibu (Latvian Limited Liability Company)</li>
                <li><strong>Registration number:</strong> 40203665505</li>
                <li><strong>Registered in:</strong> Republic of Latvia, European Union</li>
                <li><strong>Registered address:</strong> Riga, Latvia</li>
                <li><strong>VAT status:</strong> Not VAT registered as of the date of this document</li>
                <li><strong>Website:</strong> aeonovx.com</li>
                <li><strong>General contact:</strong> info@aeonovx.com</li>
                <li><strong>Commercial register:</strong> Latvijas Republikas Uznemumu registrs — www.ur.gov.lv</li>
            </ul>

            <h2>Nature of Business</h2>
            <p>
                AeonovX SIA is a technology product studio and digital innovation lab. The company designs, develops, and operates digital platforms and technology products. AeonovX SIA does not provide regulated financial, legal, or medical services.
            </p>
            <p>Products currently developed by AeonovX SIA:</p>
            <ul>
                <li><strong>OwnPager</strong> — social utility platform (in development)</li>
                <li><strong>GoZeroing</strong> — conversational intelligence platform (experimental)</li>
            </ul>
            <p>
                Each product operates independently and maintains its own website, terms of service, and privacy policy. This Legal Notice and the associated legal documents apply solely to aeonovx.com.
            </p>

            <h2>Supervisory and Regulatory Information</h2>
            <ul>
                <li><strong>Data protection authority:</strong> Datu valsts inspekcija (DVI) — www.dvi.gov.lv · Elijas iela 17, Riga, LV-1050</li>
                <li><strong>Commercial register:</strong> Latvijas Republikas Uznemumu registrs — www.ur.gov.lv</li>
                <li><strong>Governing law:</strong> Laws of the Republic of Latvia; applicable European Union law including GDPR</li>
            </ul>

            <h2>Intellectual Property Notice</h2>
            <p>
                All content published on aeonovx.com — including text, design, graphics, logos, and software — is the intellectual property of AeonovX SIA or its licensors and is protected under Latvian and EU copyright and intellectual property law. Unauthorised reproduction, distribution, or commercial use of any content is strictly prohibited without prior written consent.
            </p>

            <h2>Contact for Legal Correspondence</h2>
            <p>
                For all legal notices, regulatory correspondence, data protection requests, and intellectual property matters, please contact <strong>info@aeonovx.com</strong>.
            </p>
        </LegalPageLayout>
    );
};

export default LegalNotice;
