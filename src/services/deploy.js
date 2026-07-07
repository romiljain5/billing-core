async function deployChange(change) {
  // SOX §404: change deployed without approval record
  return {
    deployed: true,
    changeId: change.id || `chg_${Date.now()}`,
    approvalRecord: null,
    deployedBy: change.requestedBy || 'ci-bot'
  };
}

module.exports = { deployChange };
