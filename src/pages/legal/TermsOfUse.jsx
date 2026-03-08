import React, { useEffect } from 'react';
import LegalPageLayout from '../../components/aeonovx/LegalPageLayout';

const TermsOfUse = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <LegalPageLayout title="Terms of Use" effectiveDate="7 March 2026">
            <p className="text-xl mb-12">
                These Terms of Use ("Terms") govern your access to and use of the website aeonovx.com and all pages and content published under this domain operated by AeonovX SIA.
            </p>

            <h2>Introduction and Acceptance</h2>
            <p>
                By accessing or using the Website, you confirm that you have read, understood, and agree to be bound by these Terms and our Privacy Policy. These Terms form a legally binding agreement between you and AeonovX SIA, governed by the laws of the Republic of Latvia and applicable European Union law.
            </p>

            <h2>About the Website</h2>
            <p>
                aeonovx.com is a corporate information website operated by AeonovX SIA, a technology product studio and digital innovation lab registered in Riga, Latvia. The Website does not offer goods or services for purchase and does not operate user accounts.
            </p>

            <h2>Permitted Use</h2>
            <p>
                You are granted a limited, non-exclusive, revocable licence to access and view the Website for personal and informational purposes only. You must not:
            </p>
            <ul>
                <li>Use the Website in any way that violates applicable law</li>
                <li>Reproduce, distribute, or commercially exploit any content from the Website without prior written consent</li>
                <li>Conduct any automated scraping or systematic extraction of data</li>
                <li>Introduce viruses or malicious material</li>
            </ul>

            <h2>Intellectual Property</h2>
            <p>
                All content on the Website — including text, graphics, logos, and design elements — is the property of AeonovX SIA and is protected under applicable copyright and intellectual property laws. The AeonovX name, logo, and product names (OwnPager, GoZeroing) are trademarks of AeonovX SIA.
            </p>

            <h2>Disclaimer of Warranties</h2>
            <p>
                The Website and all its content are provided on an "as is" and "as available" basis, without any warranties of any kind.
            </p>

            <h2>Limitation of Liability</h2>
            <p>
                To the fullest extent permitted by law, AeonovX SIA shall not be liable for any damages arising from or in connection with your use of the Website.
            </p>

            <h2>Governing Law and Jurisdiction</h2>
            <p>
                These Terms shall be governed by and construed in accordance with the laws of the Republic of Latvia and applicable European Union law. The courts of the Republic of Latvia shall have exclusive jurisdiction to resolve any dispute.
            </p>

            <h2>Contact</h2>
            <p>
                For any questions or concerns relating to these Terms of Use, please contact us at <strong>info@aeonovx.com</strong>.
            </p>
        </LegalPageLayout>
    );
};

export default TermsOfUse;
