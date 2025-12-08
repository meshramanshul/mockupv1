import { ButtonV2, Icon, TextV2, Flex, Grid } from '@stagwell-marketing-cloud/smc-components'
import Header from '../components/Header'
import Footer from '../components/Footer'

const LandingPage = () => {
  return (
    <Flex direction="column" style={{ minHeight: "100vh", backgroundColor: "white" }}>
      <Header />
      <Flex direction="column" flex="1">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <Grid columns="repeat(auto-fit, minmax(300px, 1fr))" gap="x6" alignItems="center">
            <Flex direction="column" gap="x6">
              <TextV2 variant="display1" style={{ fontWeight: 700 }}>
                AI-powered thematic clustering
              </TextV2>
              <TextV2 variant="heading1" style={{ color: "#4b5563" }}>
                Transform your survey data into actionable insights with advanced thematic analysis and sentiment discovery
              </TextV2>
              <ButtonV2
                variant="primary"
                size="medium"
                onClick={() => window.location.href = "/upload"}
              >
                Get Started
              </ButtonV2>
            </Flex>
            <div className="hidden lg:block">
              <div className="w-full h-64 bg-primary/20 rounded-lg flex items-center justify-center">
                <div className="w-32 h-32 bg-primary/30 rounded-lg transform rotate-45"></div>
              </div>
            </div>
          </Grid>
        </section>

        {/* Features Section */}
        <section className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Grid columns="repeat(auto-fit, minmax(250px, 1fr))" gap="x6">
              {/* Feature 1 */}
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                  <Icon name="cloud_upload" style={{ fontSize: "24px", color: "var(--color-primary)" }} />
                </div>
                <TextV2 variant="heading3" style={{ fontWeight: 600, marginBottom: "8px" }}>Upload survey data</TextV2>
                <TextV2 variant="body3" style={{ color: "#64748b" }}>
                  Import CSV or Excel files with open-ended responses and demographics
                </TextV2>
              </div>

              {/* Feature 2 */}
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                  <Icon name="auto_awesome" style={{ fontSize: "24px", color: "var(--color-primary)" }} />
                </div>
                <TextV2 variant="heading3" style={{ fontWeight: 600, marginBottom: "8px" }}>AI theme detection</TextV2>
                <TextV2 variant="body3" style={{ color: "#64748b" }}>
                  Automatically assign themes using your codeframe and OpenAI's GPT-4
                </TextV2>
              </div>

              {/* Feature 3 */}
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                  <Icon name="bar_chart" style={{ fontSize: "24px", color: "var(--color-primary)" }} />
                </div>
                <TextV2 variant="heading3" style={{ fontWeight: 600, marginBottom: "8px" }}>Sentiment analysis</TextV2>
                <TextV2 variant="body3" style={{ color: "#64748b" }}>
                  Multi-dimensional sentiment with emotion detection (joy, trust, anger, etc.)
                </TextV2>
              </div>

              {/* Feature 4 */}
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                  <Icon name="download1" style={{ fontSize: "24px", color: "var(--color-primary)" }} />
                </div>
                <TextV2 variant="heading3" style={{ fontWeight: 600, marginBottom: "8px" }}>Export results</TextV2>
                <TextV2 variant="body3" style={{ color: "#64748b" }}>
                  Download enhanced dataset with theme codes and sentiment scores
                </TextV2>
              </div>
            </Grid>
          </div>
        </section>

        {/* How it Works Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <TextV2 variant="display2" style={{ fontWeight: 700, marginBottom: "48px", textAlign: "center" }}>How it works</TextV2>
            <Grid columns="repeat(auto-fit, minmax(250px, 1fr))" gap="x8">
              {/* Step 1 */}
              <Flex direction="column" align="center" gap="x4" style={{ textAlign: "center" }}>
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                  <TextV2 variant="heading2" style={{ color: "white", fontWeight: 700 }}>1</TextV2>
                </div>
                <TextV2 variant="heading3" style={{ fontWeight: 600, marginBottom: "8px" }}>Upload survey data</TextV2>
                <TextV2 variant="body3" style={{ color: "#4b5563" }}>
                  Upload a CSV/Excel file containing survey responses with open-ended questions
                </TextV2>
              </Flex>

              {/* Step 2 */}
              <Flex direction="column" align="center" gap="x4" style={{ textAlign: "center" }}>
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                  <TextV2 variant="heading2" style={{ color: "white", fontWeight: 700 }}>2</TextV2>
                </div>
                <TextV2 variant="heading3" style={{ fontWeight: 600, marginBottom: "8px" }}>Define your codeframe</TextV2>
                <TextV2 variant="body3" style={{ color: "#4b5563" }}>
                  Upload a JSON codeframe with your taxonomy of themes and keywords
                </TextV2>
              </Flex>

              {/* Step 3 */}
              <Flex direction="column" align="center" gap="x4" style={{ textAlign: "center" }}>
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                  <TextV2 variant="heading2" style={{ color: "white", fontWeight: 700 }}>3</TextV2>
                </div>
                <TextV2 variant="heading3" style={{ fontWeight: 600, marginBottom: "8px" }}>Run analysis</TextV2>
                <TextV2 variant="body3" style={{ color: "#4b5563" }}>
                  AI analyzes each response, assigning themes and detecting sentiment
                </TextV2>
              </Flex>

              {/* Step 4 */}
              <Flex direction="column" align="center" gap="x4" style={{ textAlign: "center" }}>
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                  <TextV2 variant="heading2" style={{ color: "white", fontWeight: 700 }}>4</TextV2>
                </div>
                <TextV2 variant="heading3" style={{ fontWeight: 600, marginBottom: "8px" }}>Explore & Export</TextV2>
                <TextV2 variant="body3" style={{ color: "#4b5563" }}>
                  View interactive dashboards, read verbatims, and export enhanced data
                </TextV2>
              </Flex>
            </Grid>
          </div>
        </section>
      </Flex>
      <Footer />
    </Flex>
  )
}

export default LandingPage

