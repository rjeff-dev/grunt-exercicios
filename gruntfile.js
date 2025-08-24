module.exports = function(grunt) {
    grunt.initConfig({
        pkg: grunt.file.readJSON('package.json'),

        less: {
            development: {
                files: {
                    'dev/styles/style.css':'src/styles/style.less'
                }
            }, // Lembra da virgulaaaaa
            production: {
                options: {
                    compress: true
                }, // Lembra da virgulaaaaa
                files: {
                    'dist/styles/style.min.css':'src/styles/style.less'
                }
            }
        }, // Lembra da virgulaaaaa
        watch:{
            less: {
                files: ['src/styles/**/*.less'],
                tasks: ['less:development']
            }, // Lembra da virgulaaaaa 
            html:{
                files: ['src/index.html'],
                tasks: ['replace:dev']
            }
        }, // Lembra da virgulaaaaa 
        replace:  {
            dev: {
                options:{
                    patterns: [
                        {
                            match:'ENDERECO_DO_CSS',
                            replacement: './styles/style.css'
                        },
                        {
                            match:'ENDERECO_DO_JS',
                            replacement: '..src/scripts/script.js'
                        }
                    ]
                }, // Lembra da virgulaaaaa
                files: [
                    {
                        expand: true,
                        flatten: true,
                        src: ['src/index.html'],
                        dest: 'dev/'
                    }
                ]
            }, // Lembra da virgulaaaaa
            dist: {
                options:{
                    patterns: [
                        {
                            match:'ENDERECO_DO_CSS',
                            replacement: './styles/style.min.css'
                        },
                        {
                            match:'ENDERECO_DO_JS',
                            replacement: './scripts/script.min.js'
                        }
                    ]
                }, // Lembra da virgulaaaaa
                files: [
                    {
                        expand: true,
                        flatten: true,
                        src: ['prebuild/index.html'],
                        dest: 'dist/'
                    }
                ]
            }
        },// Lembra da virgulaaaaa
        htmlmin:{
            dist:{
                options:{
                    removeComments: true,
                    collapseWhitespace: true
                },// Lembra da virgulaaaaa
                files:{
                    'prebuild/index.html': 'src/index.html'
                }
            }
        },// Lembra da virgulaaaaa
        clean: ['prebuild'],
        uglify: {
            target: {
                files: {
                    'dist/scripts/script.min.js': 'src/scripts/script.js'
                }
            }
        }
    });

    grunt.loadNpmTasks('grunt-contrib-less'); // Compila de less para css
    grunt.loadNpmTasks('grunt-contrib-watch'); // assiste as alterações e automatiza
    grunt.loadNpmTasks('grunt-replace'); // Mudar arquivos especificos
    grunt.loadNpmTasks('grunt-contrib-htmlmin'); // minifica o html
    grunt.loadNpmTasks('grunt-contrib-clean'); // exclui uma pasta especifica
    grunt.loadNpmTasks('grunt-contrib-uglify'); //cria a versão minificada

    grunt.registerTask('default', ['watch']); // Comando Npm run grunt de forma automatica 
    grunt.registerTask('build', ['less:production', 'htmlmin:dist', 'replace:dist', 'clean', 'uglify']);
};