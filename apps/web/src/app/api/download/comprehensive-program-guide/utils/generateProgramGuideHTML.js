import { styles } from "./styles";
import { getHeader } from "./sections/header";
import { getTableOfContents } from "./sections/tableOfContents";
import { getIntroduction } from "./sections/introduction";
import { getPhilosophy } from "./sections/philosophy";
import { getPrograms } from "./sections/programs";
import { getComparisonChart } from "./sections/comparisonChart";
import { getSuccessStories } from "./sections/successStories";
import { getGettingStarted } from "./sections/gettingStarted";
import { getFaq } from "./sections/faq";
import { getNextSteps } from "./sections/nextSteps";
import { getFooter } from "./sections/footer";

export function generateProgramGuideHTML() {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Lab2Life Comprehensive Program Guide</title>
    ${styles}
</head>
<body>
    ${getHeader()}
    ${getTableOfContents()}
    <div class="page-break"></div>
    ${getIntroduction()}
    <div class="page-break"></div>
    ${getPhilosophy()}
    <div class="page-break"></div>
    ${getPrograms()}
    <div class="page-break"></div>
    ${getComparisonChart()}
    <div class="page-break"></div>
    ${getSuccessStories()}
    <div class="page-break"></div>
    ${getGettingStarted()}
    <div class="page-break"></div>
    ${getFaq()}
    <div class="page-break"></div>
    ${getNextSteps()}
    ${getFooter()}
</body>
</html>
`;
}
