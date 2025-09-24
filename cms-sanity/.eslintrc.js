module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true
  },
  extends: [
    'eslint:recommended',
    '@sanity/eslint-config-sanity'
  ],
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    ecmaFeatures: {
      jsx: true
    }
  },
  plugins: [
    'react',
    'react-hooks'
  ],
  rules: {
    // Errores que deben ser corregidos
    'no-unused-vars': 'error',
    'no-undef': 'error',
    'no-console': 'warn',
    'no-debugger': 'error',
    
    // React específico
    'react/jsx-uses-react': 'error',
    'react/jsx-uses-vars': 'error',
    'react/prop-types': 'warn',
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',
    
    // Estilo de código
    'indent': ['error', 2],
    'linebreak-style': ['error', 'unix'],
    'quotes': ['error', 'single'],
    'semi': ['error', 'never'],
    
    // Mejores prácticas
    'eqeqeq': 'error',
    'curly': 'error',
    'no-eval': 'error',
    'no-implied-eval': 'error',
    'no-new-func': 'error',
    
    // Variables
    'no-delete-var': 'error',
    'no-label-var': 'error',
    'no-shadow': 'error',
    'no-undef-init': 'error',
    
    // ES6+
    'arrow-spacing': 'error',
    'no-confusing-arrow': 'error',
    'no-duplicate-imports': 'error',
    'no-var': 'error',
    'prefer-const': 'error',
    'prefer-arrow-callback': 'error',
    'prefer-template': 'error',
    
    // Espaciado y formato
    'comma-dangle': ['error', 'never'],
    'comma-spacing': 'error',
    'key-spacing': 'error',
    'keyword-spacing': 'error',
    'object-curly-spacing': ['error', 'always'],
    'array-bracket-spacing': ['error', 'never'],
    'space-before-blocks': 'error',
    'space-in-parens': ['error', 'never'],
    
    // Sanity específico
    'object-shorthand': 'error',
    'prefer-object-spread': 'error'
  },
  globals: {
    // Variables globales específicas de Sanity
    'React': 'readonly'
  },
  settings: {
    react: {
      version: 'detect'
    }
  },
  ignorePatterns: [
    'node_modules/',
    'dist/',
    '.sanity/',
    'static/',
    '*.config.js'
  ],
  overrides: [
    {
      files: ['schemas/**/*.js'],
      rules: {
        'no-anonymous-exports': 'off'
      }
    },
    {
      files: ['seed.js'],
      rules: {
        'no-console': 'off'
      }
    }
  ]
};
