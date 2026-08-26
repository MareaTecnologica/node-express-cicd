pipeline {
    agent any

    environment {
        APP_NAME = 'node-express-cicd'
        DEPLOY_PORT = '3000'
    }

    stages {
        stage('1. Checkout / Clonar Código') {
            steps {
                echo 'Obteniendo código fuente desde GitHub...'
                // Clona automáticamente la rama configurada en el Job
                checkout scm
                sh 'node -v'
                sh 'npm -v'
            }
        }

        stage('2. Instalar Dependencias') {
            steps {
                echo 'Instalando paquetes de node_modules...'
                sh 'npm install'
            }
        }

        stage('3. Pruebas Unitarias') {
            steps {
                echo 'Ejecutando suite de pruebas automatizadas con Jest...'
                sh 'npm test'
            }
        }

        stage('4. Empaquetado de Artefacto') {
            steps {
                echo 'Empaquetando la aplicación para producción...'
                sh 'tar -czvf app-build.tar.gz server.js package.json node_modules/'
                archiveArtifacts artifacts: 'app-build.tar.gz', fingerprint: true
            }
        }

stage('5. Despliegue Real') {
    steps {
        echo 'Iniciando servidor Node.js en segundo plano...'
        sh '''
            pkill -f "node server.js" || true
            JENKINS_NODE_COOKIE=dontKillMe nohup npm start > app.log 2>&1 &
            sleep 3
            curl -f http://localhost:3000/ || exit 1
        '''
    }
}
    }

    post {
        always {
            echo 'Finalizando ejecución del pipeline...'
        }
        success {
            echo '¡El Pipeline finalizó con ÉXITO! La aplicación está corriendo en http://localhost:3000'
        }
        failure {
            echo '¡El Pipeline FALLÓ! Revisa la salida de la consola.'
        }
    }
}
