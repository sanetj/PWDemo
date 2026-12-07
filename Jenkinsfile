
pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
        timestamps()
        timeout(time: 45, unit: 'MINUTES')
    }

    environment {
        PATH = "/opt/homebrew/bin:/Users/sanketjadhavar/.npm-global/bin:${env.PATH}"
        CI = 'true'
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Verify Tools') {
            steps {
                sh '''
                    node --version
                    npm --version
                    git --version
                '''
            }
        }

        stage('Clean Previous Results') {
            steps {
                sh 'rm -rf test-results playwright-report allure-results allure-report'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Install Playwright Browser') {
            steps {
                sh 'npx playwright install chromium'
            }
        }

        stage('TypeScript Check') {
            steps {
                sh 'npm run typecheck'
            }
        }

        stage('Lint') {
            steps {
                sh 'npm run lint'
            }
        }

        stage('Execute Playwright Tests') {
            steps {
                sh 'npm test'
            }
        }
    }

    post {
        always {
            script {
                if (fileExists('allure-results')) {
                    sh 'npm run report:allure:generate'
                }
            }

            archiveArtifacts(
                artifacts: 'playwright-report/**,allure-results/**,allure-report/**,test-results/**',
                allowEmptyArchive: true
            )
        }
    }
}
