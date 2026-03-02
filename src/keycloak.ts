import Keycloak from 'keycloak-js';

const keycloakConfig = {
  url: 'http://localhost:8080', 
  realm: 'agencia-ia',
  clientId: 'agencia-ia-client' 
};

const keycloak = typeof window !== 'undefined' ? new Keycloak(keycloakConfig) : null;

export default keycloak;