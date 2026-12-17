/**
 * @jest-environment node
 */
/**
 * (C) Copyright IBM Corp. 2023.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

/* eslint-disable no-console */

const ContextBasedRestrictionsV1 = require('../dist/context-based-restrictions/v1');
// eslint-disable-next-line node/no-unpublished-require
const authHelper = require('../test/resources/auth-helper.js');
// You can use the readExternalSources method to access additional configuration values
const { readExternalSources } = require('ibm-cloud-sdk-core');

//
// This file provides an example of how to use the Context Based Restrictions service.
//
// The following configuration properties are assumed to be defined:
// CONTEXT_BASED_RESTRICTIONS_URL=<service base url>
// CONTEXT_BASED_RESTRICTIONS_AUTH_TYPE=iam
// CONTEXT_BASED_RESTRICTIONS_APIKEY=<IAM apikey>
// CONTEXT_BASED_RESTRICTIONS_AUTH_URL=<IAM token service base URL - omit this if using the production environment>
// CONTEXT_BASED_RESTRICTIONS_TEST_ACCOUNT_ID=<the id of the account under which test CBR zones and rules are created>
// CONTEXT_BASED_RESTRICTIONS_TEST_SERVICE_NAME=<the name of the service to be associated with the test CBR rules>
// CONTEXT_BASED_RESTRICTIONS_TEST_VPC_CRN=<the CRN of the vpc instance to be associated with the test CBR rules>
// CONTEXT_BASED_RESTRICTIONS_TEST_TARGET_ACCOUNT_ID=<the id of a child account in the enterprise that owns the test account, used as the zone assignment target>
//
// These configuration properties can be exported as environment variables, or stored
// in a configuration file and then:
// export IBM_CREDENTIALS_FILE=<name of configuration file>
//
const configFile = 'context_based_restrictions_v1.env';

const describe = authHelper.prepareTests(configFile);

const originalLog = console.log;
const originalWarn = console.warn;

const consoleLogMock = jest.spyOn(console, 'log');
const consoleWarnMock = jest.spyOn(console, 'warn');

describe('ContextBasedRestrictionsV1', () => {
  const contextBasedRestrictionsService = ContextBasedRestrictionsV1.newInstance({});
  const config = readExternalSources(ContextBasedRestrictionsV1.DEFAULT_SERVICE_NAME);
  const {
    apikey: apiKey,
    url: URL,
    authUrl,
    testAccountId: accountId,
    testServiceName: serviceName,
    testVpcCrn: vpcCRN,
    testTargetAccountId: targetAccountId,
  } = config;

  expect(config).not.toBeNull();
  expect(accountId).not.toBeNull();
  expect(accountId).toBeDefined();
  expect(apiKey).not.toBeNull();
  expect(apiKey).toBeDefined();
  expect(URL).not.toBeNull();
  expect(URL).toBeDefined();
  expect(authUrl).not.toBeNull();
  expect(authUrl).toBeDefined();
  expect(serviceName).not.toBeNull();
  expect(serviceName).toBeDefined();
  expect(vpcCRN).not.toBeNull();
  expect(vpcCRN).toBeDefined();
  expect(targetAccountId).not.toBeNull();
  expect(targetAccountId).toBeDefined();

  let zoneId;
  let zoneRev;
  let ruleId;
  let ruleRev;
  let zoneAssignmentId;
  let zoneAssignmentRev;

  test('createZone request example', async () => {
    consoleLogMock.mockImplementation((output) => {
      originalLog(output);
    });
    consoleWarnMock.mockImplementation((output) => {
      // if an error occurs, display the message and then fail the test
      originalWarn(output);
      expect(true).toBeFalsy();
    });

    originalLog('createZone() result:');
    // begin-create_zone

    // Request models needed by this operation.

    // AddressIPAddress
    const ipAddressModel = {
      type: 'ipAddress',
      value: '169.23.56.234',
    };
    const ipAddressV6Model = {
      type: 'ipAddress',
      value: '3ffe:1900:fe21:4545::',
    };
    // AddressIPAddressRange
    const ipRangeAddressModel = {
      type: 'ipRange',
      value: '169.23.22.0-169.23.22.255',
    };
    const ipRangeAddressV6Model = {
      type: 'ipRange',
      value: '3ffe:1900:fe21:4545::-3ffe:1900:fe21:6767::',
    };
    // AddressSubnet
    const subnetAddressModel = {
      type: 'subnet',
      value: '192.0.2.0/24',
    };
    // AddressVPC
    const vpcAddressModel = {
      type: 'vpc',
      value: vpcCRN,
    };
    // AddressInstance
    const instanceAddressModel = {
      type: 'instance',
      value: vpcCRN,
    };
    // AddressServiceRef
    const serviceRefAddressModel = {
      type: 'serviceRef',
      ref: {
        account_id: accountId,
        service_name: 'cloud-object-storage',
      },
    };
    // AddressIPAddress
    const excludedIPAddressModel = {
      type: 'ipAddress',
      value: '169.23.22.127',
    };

    const params = {
      name: 'an example of zone',
      accountId,
      addresses: [ipAddressModel, ipAddressV6Model, ipRangeAddressModel, ipRangeAddressV6Model, subnetAddressModel, vpcAddressModel, instanceAddressModel, serviceRefAddressModel],
      excluded: [excludedIPAddressModel],
      description: 'this is an example of zone',
    };

    try {
      const res = await contextBasedRestrictionsService.createZone(params);
      zoneId = res.result.id;
      zoneRev = res.headers.etag;
      console.log(JSON.stringify(res.result, null, 2));
    } catch (err) {
      console.warn(err);
    }

    // end-create_zone
  });

  test('listZones request example', async () => {
    consoleLogMock.mockImplementation((output) => {
      originalLog(output);
    });
    consoleWarnMock.mockImplementation((output) => {
      // if an error occurs, display the message and then fail the test
      originalWarn(output);
      expect(true).toBeFalsy();
    });

    originalLog('listZones() result:');
    // begin-list_zones

    const params = {
      accountId,
    };

    try {
      const res = await contextBasedRestrictionsService.listZones(params);
      console.log(JSON.stringify(res.result, null, 2));
    } catch (err) {
      console.warn(err);
    }

    // end-list_zones
  });

  test('getZone request example', async () => {
    consoleLogMock.mockImplementation((output) => {
      originalLog(output);
    });
    consoleWarnMock.mockImplementation((output) => {
      // if an error occurs, display the message and then fail the test
      originalWarn(output);
      expect(true).toBeFalsy();
    });

    originalLog('getZone() result:');
    // begin-get_zone

    const params = {
      zoneId,
    };

    try {
      const res = await contextBasedRestrictionsService.getZone(params);
      console.log(JSON.stringify(res.result, null, 2));
    } catch (err) {
      console.warn(err);
    }

    // end-get_zone
  });

  test('replaceZone request example', async () => {
    consoleLogMock.mockImplementation((output) => {
      originalLog(output);
    });
    consoleWarnMock.mockImplementation((output) => {
      // if an error occurs, display the message and then fail the test
      originalWarn(output);
      expect(true).toBeFalsy();
    });

    originalLog('replaceZone() result:');
    // begin-replace_zone

    // Request models needed by this operation.

    // AddressIPAddress
    const addressModel = {
      type: 'ipAddress',
      value: '169.23.56.234',
    };

    const params = {
      zoneId,
      ifMatch: zoneRev,
      name: 'an example of updated zone',
      accountId,
      addresses: [addressModel],
      description: 'this is an example of updated zone',
    };

    try {
      const res = await contextBasedRestrictionsService.replaceZone(params);
      zoneId = res.result.id;
      zoneRev = res.headers.etag;

      console.log(JSON.stringify(res.result, null, 2));
    } catch (err) {
      console.warn(err);
    }

    // end-replace_zone
  });

  test('listAvailableServicerefTargets request example', async () => {
    consoleLogMock.mockImplementation((output) => {
      originalLog(output);
    });
    consoleWarnMock.mockImplementation((output) => {
      // if an error occurs, display the message and then fail the test
      originalWarn(output);
      expect(true).toBeFalsy();
    });

    originalLog('listAvailableServicerefTargets() result:');
    // begin-list_available_serviceref_targets

    try {
      const res = await contextBasedRestrictionsService.listAvailableServicerefTargets({});
      console.log(JSON.stringify(res.result, null, 2));
    } catch (err) {
      console.warn(err);
    }

    // end-list_available_serviceref_targets
  });

  test('getServicerefTarget request example', async () => {
    consoleLogMock.mockImplementation((output) => {
      originalLog(output);
    });
    consoleWarnMock.mockImplementation((output) => {
      // if an error occurs, display the message and then fail the test
      originalWarn(output);
      expect(true).toBeFalsy();
    });

    originalLog('getServicerefTarget() result:');
    exampleServiceName = "containers-kubernetes" 
    // begin-get_serviceref_target

    const params = {
      serviceName: exampleServiceName,
    };

    let res;
    try {
      res = await contextBasedRestrictionsService.getServicerefTarget(params);
      console.log(JSON.stringify(res.result, null, 2));
    } catch (err) {
      console.warn(err);
    }

    // end-get_serviceref_target
  });

  test('createRule request example', async () => {
    consoleLogMock.mockImplementation((output) => {
      originalLog(output);
    });
    consoleWarnMock.mockImplementation((output) => {
      // if an error occurs, display the message and then fail the test
      originalWarn(output);
      expect(true).toBeFalsy();
    });

    originalLog('createRule() result:');
    // begin-create_rule

    // Request models needed by this operation.

    // RuleContextAttribute
    const ruleContextAttributeModel = {
      name: 'networkZoneId',
      value: zoneId,
    };

    // RuleContext
    const ruleContextModel = {
      attributes: [ruleContextAttributeModel],
    };

    // ResourceAttribute
    const resourceAttributeAccountIdModel = {
      name: 'accountId',
      value: accountId,
    };

    // Resource Attribute
    const resourceAttributeServiceNameModel = {
      name: 'serviceName',
      value: serviceName,
      operator: 'stringEquals',
    };

    // Resource
    const resourceModel = {
      attributes: [resourceAttributeAccountIdModel, resourceAttributeServiceNameModel],
    };

    const params = {
      contexts: [ruleContextModel],
      resources: [resourceModel],
      description: 'this is an example of rule',
      enforcementMode: 'enabled',
    };

    try {
      const res = await contextBasedRestrictionsService.createRule(params);
      ruleId = res.result.id;
      ruleRev = res.headers.etag;
      console.log(JSON.stringify(res.result, null, 2));
    } catch (err) {
      console.warn(err);
    }

    // end-create_rule
  });

  test('listRules request example', async () => {
    consoleLogMock.mockImplementation((output) => {
      originalLog(output);
    });
    consoleWarnMock.mockImplementation((output) => {
      // if an error occurs, display the message and then fail the test
      originalWarn(output);
      expect(true).toBeFalsy();
    });

    originalLog('listRules() result:');
    // begin-list_rules

    const params = {
      accountId,
    };

    try {
      const res = await contextBasedRestrictionsService.listRules(params);
      console.log(JSON.stringify(res.result, null, 2));
    } catch (err) {
      console.warn(err);
    }

    // end-list_rules
  });

  test('getRule request example', async () => {
    consoleLogMock.mockImplementation((output) => {
      originalLog(output);
    });
    consoleWarnMock.mockImplementation((output) => {
      // if an error occurs, display the message and then fail the test
      originalWarn(output);
      expect(true).toBeFalsy();
    });

    originalLog('getRule() result:');
    // begin-get_rule

    const params = {
      ruleId,
    };

    try {
      const res = await contextBasedRestrictionsService.getRule(params);
      console.log(JSON.stringify(res.result, null, 2));
    } catch (err) {
      console.warn(err);
    }

    // end-get_rule
  });

  test('replaceRule request example', async () => {
    consoleLogMock.mockImplementation((output) => {
      originalLog(output);
    });
    consoleWarnMock.mockImplementation((output) => {
      // if an error occurs, display the message and then fail the test
      originalWarn(output);
      expect(true).toBeFalsy();
    });

    originalLog('replaceRule() result:');
    // begin-replace_rule

    // Request models needed by this operation.

    // RuleContextAttribute
    const ruleContextAttributeModel = {
      name: 'networkZoneId',
      value: zoneId,
    };

    // RuleContext
    const ruleContextModel = {
      attributes: [ruleContextAttributeModel],
    };

    // ResourceAttribute
    const resourceAttributeAccountIdModel = {
      name: 'accountId',
      value: accountId,
    };

    // ResourceAttribute
    const resourceAttributeServiceNameModel = {
      name: 'serviceName',
      value: serviceName,
    };

    const resourceTagAttributeModel = {
      name: 'TagName',
      value: 'aTagValue',
    };

    // Resource
    const resourceModel = {
      attributes: [resourceAttributeAccountIdModel, resourceAttributeServiceNameModel],
      tags: [resourceTagAttributeModel],
    };

    const params = {
      ruleId,
      ifMatch: ruleRev,
      contexts: [ruleContextModel],
      resources: [resourceModel],
      description: 'this is an example of updated rule',
      enforcementMode: 'disabled',
    };

    try {
      const res = await contextBasedRestrictionsService.replaceRule(params);
      ruleId = res.result.id;
      ruleRev = res.headers.etag;
      console.log(JSON.stringify(res.result, null, 2));
    } catch (err) {
      console.warn(err);
    }

    // end-replace_rule
  });

  test('getAccountSettings request example', async () => {
    consoleLogMock.mockImplementation((output) => {
      originalLog(output);
    });
    consoleWarnMock.mockImplementation((output) => {
      // if an error occurs, display the message and then fail the test
      originalWarn(output);
      expect(true).toBeFalsy();
    });

    originalLog('getAccountSettings() result:');
    // begin-get_account_settings

    const params = {
      accountId,
    };

    try {
      const res = await contextBasedRestrictionsService.getAccountSettings(params);
      console.log(JSON.stringify(res.result, null, 2));
    } catch (err) {
      console.warn(err);
    }

    // end-get_account_settings
  });

  test('createZoneAssignment request example', async () => {
    consoleLogMock.mockImplementation((output) => {
      originalLog(output);
    });
    consoleWarnMock.mockImplementation((output) => {
      // if an error occurs, display the message and then fail the test
      originalWarn(output);
      expect(true).toBeFalsy();
    });

    originalLog('createZoneAssignment() result:');
    // begin-create_zone_assignment

    // Request models needed by this operation.

    // EnterpriseTarget
    const enterpriseTargetModel = {
      type: 'Account',
      id: targetAccountId,
    };

    // ZoneAssignmentZoneSpec
    const zoneAssignmentZoneSpecModel = {
      id: zoneId,
    };

    const params = {
      accountId,
      target: enterpriseTargetModel,
      zones: [zoneAssignmentZoneSpecModel],
    };

    try {
      const res = await contextBasedRestrictionsService.createZoneAssignment(params);
      zoneAssignmentId = res.result.assignments[0].id;
      zoneAssignmentRev = res.headers.etag;
      console.log(JSON.stringify(res.result, null, 2));
    } catch (err) {
      console.warn(err);
    }

    // end-create_zone_assignment
  });

  test('listZoneAssignments request example', async () => {
    consoleLogMock.mockImplementation((output) => {
      originalLog(output);
    });
    consoleWarnMock.mockImplementation((output) => {
      // if an error occurs, display the message and then fail the test
      originalWarn(output);
      expect(true).toBeFalsy();
    });

    originalLog('listZoneAssignments() result:');
    // begin-list_zone_assignments

    const params = {
      accountId,
    };

    try {
      const res = await contextBasedRestrictionsService.listZoneAssignments(params);
      console.log(JSON.stringify(res.result, null, 2));
    } catch (err) {
      console.warn(err);
    }

    // end-list_zone_assignments
  });

  test('getZoneAssignment request example', async () => {
    consoleLogMock.mockImplementation((output) => {
      originalLog(output);
    });
    consoleWarnMock.mockImplementation((output) => {
      // if an error occurs, display the message and then fail the test
      originalWarn(output);
      expect(true).toBeFalsy();
    });

    originalLog('getZoneAssignment() result:');
    // begin-get_zone_assignment

    const params = {
      zoneAssignmentId,
    };

    try {
      const res = await contextBasedRestrictionsService.getZoneAssignment(params);
      zoneAssignmentRev = res.headers.etag;
      console.log(JSON.stringify(res.result, null, 2));
    } catch (err) {
      console.warn(err);
    }

    // end-get_zone_assignment
  });

  test('patchZoneAssignment request example', async () => {
    consoleLogMock.mockImplementation((output) => {
      originalLog(output);
    });
    consoleWarnMock.mockImplementation((output) => {
      // if an error occurs, display the message and then fail the test
      originalWarn(output);
      expect(true).toBeFalsy();
    });

    originalLog('patchZoneAssignment() result:');
    // begin-patch_zone_assignment

    const params = {
      zoneAssignmentId,
      ifMatch: zoneAssignmentRev,
    };

    try {
      const res = await contextBasedRestrictionsService.patchZoneAssignment(params);
      console.log(JSON.stringify(res.result, null, 2));
    } catch (err) {
      console.warn(err);
    }

    // end-patch_zone_assignment
  });

  test('deleteZoneAssignment request example', async () => {
    consoleLogMock.mockImplementation((output) => {
      originalLog(output);
    });
    consoleWarnMock.mockImplementation((output) => {
      // if an error occurs, display the message and then fail the test
      originalWarn(output);
      expect(true).toBeFalsy();
    });

    // begin-delete_zone_assignment

    const params = {
      zoneAssignmentId,
    };

    try {
      await contextBasedRestrictionsService.deleteZoneAssignment(params);
    } catch (err) {
      console.warn(err);
    }

    // end-delete_zone_assignment

    // The deletion is processed asynchronously, and a zone can't be deleted while an
    // assignment still references it. Wait until the assignment is gone (404).
    let getStatus = 200;
    for (let attempt = 0; attempt < 30 && getStatus !== 404; attempt += 1) {
      try {
        await contextBasedRestrictionsService.getZoneAssignment({ zoneAssignmentId });
        getStatus = 200;
      } catch (err) {
        getStatus = err.status;
      }
      if (getStatus !== 404) {
        await new Promise((resolve) => setTimeout(resolve, 2000));
      }
    }
  }, 200000);

  test('listAvailableServiceOperations request example', async () => {
    consoleLogMock.mockImplementation((output) => {
      originalLog(output);
    });
    consoleWarnMock.mockImplementation((output) => {
      // if an error occurs, display the message and then fail the test
      originalWarn(output);
      expect(true).toBeFalsy();
    });

    originalLog('listAvailableServiceOperations() result:');
    // begin-list_available_service_operations

    const params = {
      serviceName: 'containers-kubernetes',
    };

    let res;
    try {
      res = await contextBasedRestrictionsService.listAvailableServiceOperations(params);
      console.log(JSON.stringify(res.result, null, 2));
    } catch (err) {
      console.warn(err);
    }

    // end-list_available_service_operations
  });

  test('deleteRule request example', async () => {
    consoleLogMock.mockImplementation((output) => {
      originalLog(output);
    });
    consoleWarnMock.mockImplementation((output) => {
      // if an error occurs, display the message and then fail the test
      originalWarn(output);
      expect(true).toBeFalsy();
    });

    // begin-delete_rule

    const params = {
      ruleId,
    };

    try {
      await contextBasedRestrictionsService.deleteRule(params);
    } catch (err) {
      console.warn(err);
    }

    // end-delete_rule
  });

  test('deleteZone request example', async () => {
    consoleLogMock.mockImplementation((output) => {
      originalLog(output);
    });
    consoleWarnMock.mockImplementation((output) => {
      // if an error occurs, display the message and then fail the test
      originalWarn(output);
      expect(true).toBeFalsy();
    });

    // begin-delete_zone

    const params = {
      zoneId,
    };

    try {
      await contextBasedRestrictionsService.deleteZone(params);
    } catch (err) {
      console.warn(err);
    }

    // end-delete_zone
  });
});
