/** How the connector identifies itself to the vendor. */
export interface ConnectorIdentity {
  /**
   * The integration's name as the vendor knows it - its own repository, `<owner>/<repo>`, taken verbatim from the
   * brand defaults rather than assembled from the npm author, which names whoever built the code and not the plugin.
   */
  pluginType: string;
  version: string;
}
