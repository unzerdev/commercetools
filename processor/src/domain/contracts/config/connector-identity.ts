/** How the connector identifies itself to the vendor. */
export interface ConnectorIdentity {
  /**
   * The integration's name as the vendor knows it - its own repository, `<owner>/<repo>`, taken verbatim from the
   * brand defaults rather than assembled from the npm author, which names whoever built the code and not the plugin.
   */
  pluginType: string;
  /**
   * The shop system's version. commercetools is a versionless SaaS, so this is the version of the commercetools
   * payments SDK the connector runs on - the commercetools layer that actually changes under it. Never empty.
   */
  shopVersion: string;
  version: string;
}
