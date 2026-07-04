export const styles = `
<style>
    body {
        font-family: 'Georgia', 'Times New Roman', serif;
        line-height: 1.6;
        color: #333;
        max-width: 8.5in;
        margin: 0 auto;
        padding: 1in;
        background: white;
    }
    
    .header {
        text-align: center;
        border-bottom: 3px solid #8B5CF6;
        padding-bottom: 2rem;
        margin-bottom: 3rem;
    }
    
    .logo {
        font-size: 2.5rem;
        font-weight: bold;
        color: #8B5CF6;
        margin-bottom: 0.5rem;
    }
    
    .subtitle {
        font-size: 1.2rem;
        color: #666;
        font-style: italic;
    }
    
    h1 {
        color: #8B5CF6;
        font-size: 2.2rem;
        margin: 2rem 0 1rem 0;
        border-left: 4px solid #8B5CF6;
        padding-left: 1rem;
    }
    
    h2 {
        color: #EC4899;
        font-size: 1.8rem;
        margin: 1.5rem 0 1rem 0;
    }
    
    h3 {
        color: #059669;
        font-size: 1.4rem;
        margin: 1.2rem 0 0.8rem 0;
    }
    
    .program-card {
        background: linear-gradient(135deg, #F3F4F6 0%, #E5E7EB 100%);
        border: 1px solid #D1D5DB;
        border-radius: 12px;
        padding: 1.5rem;
        margin: 1rem 0;
        page-break-inside: avoid;
    }
    
    .program-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1rem;
    }
    
    .program-title {
        font-size: 1.3rem;
        font-weight: bold;
        color: #1F2937;
    }
    
    .program-price {
        background: #8B5CF6;
        color: white;
        padding: 0.5rem 1rem;
        border-radius: 6px;
        font-weight: bold;
    }
    
    .program-duration {
        background: #10B981;
        color: white;
        padding: 0.3rem 0.8rem;
        border-radius: 4px;
        font-size: 0.9rem;
        margin-bottom: 0.5rem;
        display: inline-block;
    }
    
    .comparison-table {
        width: 100%;
        border-collapse: collapse;
        margin: 1rem 0;
        font-size: 0.9rem;
    }
    
    .comparison-table th,
    .comparison-table td {
        border: 1px solid #D1D5DB;
        padding: 0.8rem;
        text-align: left;
    }
    
    .comparison-table th {
        background: #8B5CF6;
        color: white;
        font-weight: bold;
    }
    
    .comparison-table tr:nth-child(even) {
        background: #F9FAFB;
    }
    
    .success-story {
        background: linear-gradient(135deg, #EDE9FE 0%, #F3E8FF 100%);
        border-left: 4px solid #8B5CF6;
        padding: 1.5rem;
        margin: 1rem 0;
        border-radius: 8px;
        page-break-inside: avoid;
    }
    
    .quote {
        font-style: italic;
        font-size: 1.1rem;
        color: #4B5563;
        margin-bottom: 1rem;
    }
    
    .author {
        font-weight: bold;
        color: #8B5CF6;
    }
    
    .page-break {
        page-break-before: always;
    }
    
    .toc {
        background: #F9FAFB;
        padding: 1.5rem;
        border-radius: 8px;
        margin: 2rem 0;
    }
    
    .toc ul {
        list-style-type: none;
        padding-left: 0;
    }
    
    .toc li {
        padding: 0.5rem 0;
        border-bottom: 1px dotted #D1D5DB;
    }
    
    .toc li:last-child {
        border-bottom: none;
    }
    
    .highlight-box {
        background: linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%);
        border: 1px solid #F59E0B;
        border-radius: 8px;
        padding: 1rem;
        margin: 1rem 0;
    }
    
    .step-number {
        background: #8B5CF6;
        color: white;
        width: 2rem;
        height: 2rem;
        border-radius: 50%;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        margin-right: 1rem;
    }
    
    .footer {
        text-align: center;
        margin-top: 3rem;
        padding-top: 2rem;
        border-top: 2px solid #E5E7EB;
        font-size: 0.9rem;
        color: #6B7280;
    }
    
    @media print {
        body { margin: 0; }
        .page-break { page-break-before: always; }
    }
</style>
`;
