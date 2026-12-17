/**
 * (C) Copyright IBM Corp. 2026.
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

const { readExternalSources } = require('ibm-cloud-sdk-core');
const { v4: uuidv4 } = require('uuid');
const ContextBasedRestrictionsV1 = require('../../dist/context-based-restrictions/v1');

const authHelper = require('../resources/auth-helper.js');
// const { doesNotReject } = require('assert');

// testcase timeout value (200s).
const timeout = 200000;

// Location of our config file.
const configFile = 'context_based_restrictions_v1.env';

const describe = authHelper.prepareTests(configFile);

let zoneId;
let zoneEtag;
let ruleId;
let ruleEtag;
let zoneAssignmentId;
let zoneAssignmentEtag;
const unexistingZoneId = '648961210dab8fdffac52cc2f28e200f';
const unexistingRuleId = '648961210dab8fdffac52cc2f28e200f';
const unexistingZoneAssignmentId = '648961210dab8fdffac52cc2f28e200f';
const invalidID = 'this_is_an_invalid_id';

describe('ContextBasedRestrictionsV1_integration', () => {
  let contextBasedRestrictionsService;
  let config;
  let apiKey;
  let url;
  let authUrl;
  let accountId;
  let serviceName;
  let targetAccountId;

  test('Initialize service', async () => {
    contextBasedRestrictionsService = ContextBasedRestrictionsV1.newInstance({});

    expect(contextBasedRestrictionsService).not.toBeNull();

    config = readExternalSources(ContextBasedRestrictionsV1.DEFAULT_SERVICE_NAME);
    expect(config).not.toBeNull();

    apiKey = config.apikey;
    expect(apiKey).not.toBeNull();
    expect(apiKey).toBeDefined();

    url = config.url;
    expect(url).not.toBeNull();
    expect(url).toBeDefined();

    authUrl = config.authUrl;
    expect(authUrl).not.toBeNull();
    expect(authUrl).toBeDefined();

    accountId = config.testAccountId;
    expect(accountId).not.toBeNull();
    expect(accountId).toBeDefined();

    serviceName = config.testServiceName;
    expect(serviceName).not.toBeNull();
    expect(serviceName).toBeDefined();

    // The id of a child account in the enterprise that owns accountId (used as the zone assignment target).
    targetAccountId = config.testTargetAccountId;
    expect(targetAccountId).not.toBeNull();
    expect(targetAccountId).toBeDefined();

    jest.setTimeout(timeout);

    contextBasedRestrictionsService.enableRetries();
  });

  test('createZone() - Create a zone', async () => {
    const ipAddressModel = {
      type: 'ipAddress',
      value: '169.23.56.234',
    };

    const serviceRefAddressModel = {
      type: 'serviceRef',
      ref: {
        account_id: accountId,
        service_name: 'containers-kubernetes',
        location: 'dal',
      },
    };

    const params = {
      name: 'an example of zone',
      accountId,
      addresses: [ipAddressModel, serviceRefAddressModel],
      description: 'this is an example of zone',
      transactionId: uuidv4(),
    };

    let res;
    try {
      res = await contextBasedRestrictionsService.createZone(params);
    } catch (err) {
      console.log(`An error occurred: `, JSON.stringify(err));
    }

    expect(res).toBeDefined();
    expect(res.status).toBe(201);
    expect(res.result).toBeDefined();

    zoneId = res.result.id;
    zoneEtag = res.headers.etag;
  });

  test('createZone() - Create a zone with "invalid ip address format" error', async () => {
    const addressModel = {
      type: 'ipAddress',
      value: '169.23.56.234.',
    };

    const params = {
      name: 'another example of zone',
      accountId,
      addresses: [addressModel],
      description: 'this is another example of zone',
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.createZone(params)).rejects.toMatchObject({
      status: 400,
    });
  });

  test('createZone() - Create a zone with "duplicated name" error', async () => {
    const addressModel = {
      type: 'ipAddress',
      value: '169.23.57.235',
    };

    const params = {
      name: 'an example of zone',
      accountId,
      addresses: [addressModel],
      description: 'this is an example of zone',
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.createZone(params)).rejects.toMatchObject({
      status: 409,
    });
  });

  test('listZones() - List zones', async () => {
    const params = {
      accountId,
      transactionId: uuidv4(),
    };

    const res = await contextBasedRestrictionsService.listZones(params);
    expect(res).toBeDefined();
    expect(res.status).toBe(200);
    expect(res.result).toBeDefined();
  });

  test('listZones() - List zones with "invalid AccountID parameter" error', async () => {
    // The zones could not be retrieved due to an invalid accountId.

    const params = {
      accountId: invalidID,
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.listZones(params)).rejects.toMatchObject({
      status: 400,
    });
  });

  test('listZones() - List zones with "Missing required parameters" error', async () => {
    // The zones could not be retrieved due to missing accountId.

    const params = {
      transactionId: uuidv4(),
    };
    await expect(contextBasedRestrictionsService.listZones(params)).rejects.toMatchObject({
      'message': 'Parameter validation errors:\n  Missing required parameters: accountId',
    });
  });

  test('getZone() - Get the specified zone', async () => {
    const params = {
      zoneId,
      transactionId: uuidv4(),
    };

    const res = await contextBasedRestrictionsService.getZone(params);
    expect(res).toBeDefined();
    expect(res.status).toBe(200);
    expect(res.result).toBeDefined();
  });

  test('getZone() - Get zone with "missing required ZoneID parameter" error', async () => {
    // The zone could not be found due to missing zone ID.

    const params = {
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.getZone(params)).rejects.toMatchObject({
      'message': 'Parameter validation errors:\n  Missing required parameters: zoneId',
    });
  });

  test('getZone() - Get zone with "zone not found" error', async () => {
    // The zone could not be found due to unexisting zone ID.

    const params = {
      zoneId: unexistingZoneId,
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.getZone(params)).rejects.toMatchObject({
      status: 404,
    });
  });

  test('replaceZone() - Update the specified zone', async () => {
    const addressModel = {
      type: 'ipAddress',
      value: '169.24.57.235',
    };

    const params = {
      zoneId,
      ifMatch: zoneEtag,
      name: 'an example of updated zone',
      accountId,
      addresses: [addressModel],
      description: 'this is an example of updated zone',
      transactionId: uuidv4(),
    };

    const res = await contextBasedRestrictionsService.replaceZone(params);
    expect(res).toBeDefined();
    expect(res.status).toBe(200);
    expect(res.result).toBeDefined();
  });

  test('replaceZone() - invalid type: Address', async () => {
    // The zone could not be updated due to invalid type 'Address'.

    const addressModel = {
      type: 'Address',
      value: '169.24.57.235',
    };

    const params = {
      zoneId,
      ifMatch: zoneEtag,
      name: 'an example of zone',
      accountId,
      addresses: [addressModel],
      description: 'this is an example of zone',
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.replaceZone(params)).rejects.toMatchObject({
      status: 400,
    });
  });

  test('replaceZone() - Update zone with "Missing required parameters: ifMatch" error', async () => {
    // The zone could not be updated due to missing required parameter: ifMatch'.

    const addressModel = {
      type: 'ipAddress',
      value: '169.24.57.235',
    };

    const params = {
      zoneId,
      name: 'an example of zone',
      accountId,
      addresses: [addressModel],
      description: 'this is an example of zone',
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.replaceZone(params)).rejects.toMatchObject({
      'message': 'Parameter validation errors:\n  Missing required parameters: ifMatch',
    });
  });

  test('replaceZone() - Update zone with "zone not found" error', async () => {
    // The zone could not be updated due to zone is not found.

    const addressModel = {
      type: 'ipAddress',
      value: '169.24.57.235',
    };

    const params = {
      zoneId: unexistingZoneId,
      ifMatch: zoneEtag,
      name: 'an example of zone',
      accountId,
      addresses: [addressModel],
      description: 'this is an example of zone',
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.replaceZone(params)).rejects.toMatchObject({
      status: 404,
    });
  });

  test('replaceZone() - Update zone with "invalid IfMath parameter" error', async () => {
    // The zone could not be updated due to invalid IfMath parameter.

    const addressModel = {
      type: 'ipAddress',
      value: '169.24.57.235',
    };

    const params = {
      zoneId,
      ifMatch: 'abc',
      name: 'an example of zone',
      accountId,
      addresses: [addressModel],
      description: 'this is an example of zone',
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.replaceZone(params)).rejects.toMatchObject({
      status: 412,
    });
  });

  test('listAvailableServicerefTargets() - List available service reference targets', async () => {
    const params = {
      type: 'all',
      transactionId: uuidv4(),
    };

    const res = await contextBasedRestrictionsService.listAvailableServicerefTargets(params);
    expect(res).toBeDefined();
    expect(res.status).toBe(200);
    expect(res.result).toBeDefined();
  });

  test('listAvailableServicerefTargets() - List available service reference targets with "invalid type parameter" error', async () => {
    // type value is not supported
    const params = {
      type: 'invalid-type',
      transactionId: uuidv4(),
    };

    await expect(
      contextBasedRestrictionsService.listAvailableServicerefTargets(params)
    ).rejects.toMatchObject({
      status: 400,
    });
  });

  test('getServicerefTarget()', async () => {
    const params = {
      serviceName: 'containers-kubernetes',
      xCorrelationId: 'testString',
      transactionId: 'testString',
    };

    const res = await contextBasedRestrictionsService.getServicerefTarget(params);
    expect(res).toBeDefined();
    expect(res.status).toBe(200);
    expect(res.result).toBeDefined();
  });

  test('getServicerefTarget() - with "service not found" error', async () => {
    const params = {
      serviceName: 'invalid-service-name',
      xCorrelationId: 'testString',
      transactionId: 'testString',
    };

    await expect(contextBasedRestrictionsService.getServicerefTarget(params)).rejects.toMatchObject(
      {
        status: 404,
      }
    );
  });

  test('createRule() - Create a rule', async () => {
    const ruleContextAttributeModel = {
      name: 'networkZoneId',
      value: zoneId,
    };

    const ruleContextModel = {
      attributes: [ruleContextAttributeModel],
    };

    const resourceAttributeAccountIdModel = {
      name: 'accountId',
      value: accountId,
      operator: 'stringEquals',
    };

    const resourceAttributeServiceNameModel = {
      name: 'serviceName',
      value: serviceName,
      operator: 'stringEquals',
    };

    const resourceTagAttributeModel = {
      name: 'aTagName',
      value: 'aTagValue',
      operator: 'stringEquals',
    };

    const resourceModel = {
      attributes: [resourceAttributeAccountIdModel, resourceAttributeServiceNameModel],
      tags: [resourceTagAttributeModel],
    };

    const params = {
      contexts: [ruleContextModel],
      resources: [resourceModel],
      description: 'this is an example of rule',
      enforcementMode: ContextBasedRestrictionsV1.CreateRuleConstants.EnforcementMode.ENABLED,
      transactionId: uuidv4(),
    };

    let res;
    try {
      res = await contextBasedRestrictionsService.createRule(params);
    } catch (err) {
      console.warn(err);
    }

    expect(res).toBeDefined();
    expect(res.status).toBe(201);
    expect(res.result).toBeDefined();

    ruleId = res.result.id;
    ruleEtag = res.headers.etag;
  });

  test('createRule() - Create a rule with API types', async () => {
    const ruleContextAttributeModel = {
      name: 'networkZoneId',
      value: zoneId,
    };

    const ruleContextModel = {
      attributes: [ruleContextAttributeModel],
    };

    const resourceAttributeAccountIdModel = {
      name: 'accountId',
      value: accountId,
      operator: 'stringEquals',
    };

    const resourceAttributeServiceNameModel = {
      name: 'serviceName',
      value: 'containers-kubernetes',
      operator: 'stringEquals',
    };

    const resourceTagAttributeModel = {
      name: 'aTagName',
      value: 'aTagValue',
      operator: 'stringEquals',
    };

    const resourceModel = {
      attributes: [resourceAttributeAccountIdModel, resourceAttributeServiceNameModel],
      tags: [resourceTagAttributeModel],
    };

    const apiTypeModel = {
      api_type_id: 'crn:v1:bluemix:public:containers-kubernetes::::api-type:management',
    };

    const operationsModel = {
      api_types: [apiTypeModel],
    };

    const params = {
      contexts: [ruleContextModel],
      resources: [resourceModel],
      operations: operationsModel,
      description: 'this is an example of rule',
      enforcementMode: ContextBasedRestrictionsV1.CreateRuleConstants.EnforcementMode.ENABLED,
      transactionId: uuidv4(),
    };

    let res;
    try {
      res = await contextBasedRestrictionsService.createRule(params);
    } catch (err) {
      console.warn(err);
    }

    expect(res).toBeDefined();
    expect(res.status).toBe(201);
    expect(res.result).toBeDefined();

    // cleanup
    const deleteParams = {
      ruleId: res.result.id,
      transactionId: uuidv4(),
    };

    const deleteRes = await contextBasedRestrictionsService.deleteRule(deleteParams);
    expect(deleteRes).toBeDefined();
    expect(deleteRes.status).toBe(204);
    expect(deleteRes.result).toBeDefined();
  });

  test('createRule() - Create a rule with "service not cbr enabled" error', async () => {
    const ruleContextAttributeModel = {
      name: 'networkZoneId',
      value: zoneId,
    };

    const ruleContextModel = {
      attributes: [ruleContextAttributeModel],
    };

    const resourceAttributeAccountIdModel = {
      name: 'accountId',
      value: accountId,
      operator: 'stringEquals',
    };

    const resourceAttributeServiceNameModel = {
      name: 'serviceName',
      value: 'cbr-not-enabled',
      operator: 'stringEquals',
    };

    const resourceTagAttributeModel = {
      name: 'aTagName',
      value: 'aTagValue',
      operator: 'stringEquals',
    };

    const resourceModel = {
      attributes: [resourceAttributeAccountIdModel, resourceAttributeServiceNameModel],
      tags: [resourceTagAttributeModel],
    };

    const params = {
      contexts: [ruleContextModel],
      resources: [resourceModel],
      description: 'this is an example of rule',
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.createRule(params)).rejects.toMatchObject({
      status: 400,
    });
  });

  test('listRules() - List rules', async () => {
    const params = {
      accountId,
      transactionId: uuidv4(),
    };

    const res = await contextBasedRestrictionsService.listRules(params);
    expect(res).toBeDefined();
    expect(res.status).toBe(200);
    expect(res.result).toBeDefined();
  });

  test('listRules() - List rules with "invalid AccountID parameter" error', async () => {
    // The rules could not be retrieved due to invalid accountId.

    const params = {
      accountId: invalidID,
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.listRules(params)).rejects.toMatchObject({
      status: 400,
    });
  });

  test('listRules() - List rules with "missing required AccountID parameter" error', async () => {
    // The rules could not be retrieved due to missing accountId.

    const params = {
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.listRules(params)).rejects.toMatchObject({
      'message': 'Parameter validation errors:\n  Missing required parameters: accountId',
    });
  });

  test('listRules() - List rule with valid service_group_id attribute', async () => {
    // create new rule with service_group_id attribute
    const ruleContextAttributeModel = {
      name: 'networkZoneId',
      value: zoneId,
    };

    const ruleContextModel = {
      attributes: [ruleContextAttributeModel],
    };

    const resourceAttributeAccountIdModel = {
      name: 'accountId',
      value: accountId,
      operator: 'stringEquals',
    };

    const resourceAttributeServiceGroupIDModel = {
      name: 'service_group_id',
      value: 'IAM',
    };

    const resourceModel = {
      attributes: [resourceAttributeAccountIdModel, resourceAttributeServiceGroupIDModel],
    };

    const params = {
      contexts: [ruleContextModel],
      resources: [resourceModel],
      description: 'this is an example of rule with a service_group_id',
      enforcementMode: ContextBasedRestrictionsV1.CreateRuleConstants.EnforcementMode.ENABLED,
      transactionId: uuidv4(),
    };

    let res;
    try {
      res = await contextBasedRestrictionsService.createRule(params);
    } catch (err) {
      console.warn(err);
    }

    expect(res).toBeDefined();
    expect(res.status).toBe(201);
    expect(res.result).toBeDefined();

    // list rule with service_group_id attribute
    const listParams = {
      accountId,
      serviceGroupId: 'IAM',
      transactionId: uuidv4(),
    };

    const listRes = await contextBasedRestrictionsService.listRules(listParams);
    expect(listRes).toBeDefined();
    expect(listRes.status).toBe(200);
    expect(listRes.result).toBeDefined();
    expect(listRes.result.count).toBe(1);
    expect(listRes.result.rules[0].id).toBe(res.result.id);

    // cleanup
    const deleteParams = {
      ruleId: res.result.id,
      transactionId: uuidv4(),
    };

    const deleteRes = await contextBasedRestrictionsService.deleteRule(deleteParams);
    expect(deleteRes).toBeDefined();
    expect(deleteRes.status).toBe(204);
    expect(deleteRes.result).toBeDefined();
  });

  test('getRule() - Get the specified rule', async () => {
    const params = {
      ruleId,
      transactionId: uuidv4(),
    };

    const res = await contextBasedRestrictionsService.getRule(params);
    expect(res).toBeDefined();
    expect(res.status).toBe(200);
    expect(res.result).toBeDefined();
  });

  test('getRule() - Get rule with "rule not found" error', async () => {
    // The rule could not be found due to unexisting rule ID .

    const params = {
      ruleId: unexistingRuleId,
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.getRule(params)).rejects.toMatchObject({
      status: 404,
    });
  });

  test('getRule() - Get rule with "Missing required parameters: ruleId" error', async () => {
    // The rule could not be found due to missing ruleId .

    const params = {
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.getRule(params)).rejects.toMatchObject({
      'message': 'Parameter validation errors:\n  Missing required parameters: ruleId',
    });
  });

  test('replaceRule() - Update the specified rule', async () => {
    const ruleContextAttributeModel = {
      name: 'networkZoneId',
      value: zoneId,
    };

    const ruleContextModel = {
      attributes: [ruleContextAttributeModel],
    };

    const resourceAttributeAccountIdModel = {
      name: 'accountId',
      value: accountId,
      operator: 'stringEquals',
    };

    const resourceAttributeServiceNameModel = {
      name: 'serviceName',
      value: serviceName,
      operator: 'stringEquals',
    };

    const resourceTagAttributeModel = {
      name: 'TagName-2',
      value: 'aTagValue-2',
      operator: 'stringEquals',
    };

    const resourceModel = {
      attributes: [resourceAttributeAccountIdModel, resourceAttributeServiceNameModel],
      tags: [resourceTagAttributeModel],
    };

    const params = {
      ruleId,
      ifMatch: ruleEtag,
      contexts: [ruleContextModel],
      resources: [resourceModel],
      description: 'this is an example of updated rule',
      enforcementMode: ContextBasedRestrictionsV1.CreateRuleConstants.EnforcementMode.DISABLED,
      transactionId: uuidv4(),
    };

    const res = await contextBasedRestrictionsService.replaceRule(params);
    expect(res).toBeDefined();
    expect(res.status).toBe(200);
    expect(res.result).toBeDefined();
  });

  test('replaceRule() - Update rule with "Missing required parameters: ifMatch" error', async () => {
    // The rule could not be found due to missing ifMatch.

    const ruleContextAttributeModel = {
      name: 'networkZoneId',
      value: zoneId,
    };

    const ruleContextModel = {
      attributes: [ruleContextAttributeModel],
    };

    const resourceAttributeAccountIdModel = {
      name: 'accountId',
      value: accountId,
      operator: 'stringEquals',
    };

    const resourceAttributeServiceNameModel = {
      name: 'serviceName',
      value: serviceName,
      operator: 'stringEquals',
    };

    const resourceTagAttributeModel = {
      name: 'TagName-2',
      value: 'aTagValue-2',
      operator: 'stringEquals',
    };

    const resourceModel = {
      attributes: [resourceAttributeAccountIdModel, resourceAttributeServiceNameModel],
      tags: [resourceTagAttributeModel],
    };

    const params = {
      ruleId: unexistingRuleId,
      contexts: [ruleContextModel],
      resources: [resourceModel],
      description: 'this is an example of rule',
      enforcementMode: ContextBasedRestrictionsV1.CreateRuleConstants.EnforcementMode.REPORT,
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.replaceRule(params)).rejects.toMatchObject({
      'message': 'Parameter validation errors:\n  Missing required parameters: ifMatch',
    });
  });

  test('replaceRule() - Update rule with "rule not found" error', async () => {
    // The rule could not be found due to unexisting rule ID.

    const ruleContextAttributeModel = {
      name: 'networkZoneId',
      value: zoneId,
    };

    const ruleContextModel = {
      attributes: [ruleContextAttributeModel],
    };

    const resourceAttributeAccountIdModel = {
      name: 'accountId',
      value: accountId,
      operator: 'stringEquals',
    };

    const resourceAttributeServiceNameModel = {
      name: 'serviceName',
      value: serviceName,
      operator: 'stringEquals',
    };

    const resourceTagAttributeModel = {
      name: 'TagName-2',
      value: 'aTagValue-2',
      operator: 'stringEquals',
    };

    const resourceModel = {
      attributes: [resourceAttributeAccountIdModel, resourceAttributeServiceNameModel],
      tags: [resourceTagAttributeModel],
    };

    const params = {
      ruleId: unexistingRuleId,
      ifMatch: ruleEtag,
      contexts: [ruleContextModel],
      resources: [resourceModel],
      description: 'this is an example of rule',
      enforcementMode: ContextBasedRestrictionsV1.CreateRuleConstants.EnforcementMode.REPORT,
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.replaceRule(params)).rejects.toMatchObject({
      status: 404,
    });
  });

  test('replaceRule() - unsupported attribute name: networkZoneID', async () => {
    // The rule could not be updated due to unsupported attribute name 'networkZoneID'.

    const ruleContextAttributeModel = {
      name: 'networkZoneID',
      value: zoneId,
    };

    const ruleContextModel = {
      attributes: [ruleContextAttributeModel],
    };

    const resourceAttributeAccountIdModel = {
      name: 'accountId',
      value: accountId,
      operator: 'stringEquals',
    };

    const resourceAttributeServiceNameModel = {
      name: 'serviceName',
      value: serviceName,
      operator: 'stringEquals',
    };

    const resourceTagAttributeModel = {
      name: 'TagName-2',
      value: 'aTagValue-2',
      operator: 'stringEquals',
    };

    const resourceModel = {
      attributes: [resourceAttributeAccountIdModel, resourceAttributeServiceNameModel],
      tags: [resourceTagAttributeModel],
    };

    const params = {
      ruleId,
      ifMatch: ruleEtag,
      contexts: [ruleContextModel],
      resources: [resourceModel],
      description: 'this is an example of rule',
      enforcementMode: ContextBasedRestrictionsV1.CreateRuleConstants.EnforcementMode.ENABLED,
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.replaceRule(params)).rejects.toMatchObject({
      status: 412,
    });
  });

  test('getAccountSettings() - Get the specified account settings', async () => {
    const params = {
      accountId,
      transactionId: uuidv4(),
    };

    const res = await contextBasedRestrictionsService.getAccountSettings(params);
    expect(res).toBeDefined();
    expect(res.status).toBe(200);
    expect(res.result).toBeDefined();
  });

  test('getAccountSettings() - Get account settings with "Missing required parameters: accountId" error', async () => {
    const params = {
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.getAccountSettings(params)).rejects.toMatchObject({
      'message': 'Parameter validation errors:\n  Missing required parameters: accountId',
    });
  });

  test('getAccountSettings() - Get account settings with "invalid AccountID parameter" error', async () => {
    const params = {
      accountId: invalidID,
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.getAccountSettings(params)).rejects.toMatchObject({
      'message': 'The parameter "account_id" in path has an error.',
    });
  });

  test('listAvailableServiceOperations() with Service Name', async () => {
    const params = {
      serviceName: 'containers-kubernetes',
      transactionId: uuidv4(),
    };

    const res = await contextBasedRestrictionsService.listAvailableServiceOperations(params);
    expect(res).toBeDefined();
    expect(res.status).toBe(200);
    expect(res.result).toBeDefined();
    res.result.api_types.forEach((apiType) => {
      expect(apiType.type).not.toEqual('');
    });
  });

  test('listAvailableServiceOperations() with Service Group', async () => {
    const params = {
      serviceGroupId: 'IAM',
      transactionId: uuidv4(),
    };

    const res = await contextBasedRestrictionsService.listAvailableServiceOperations(params);
    expect(res).toBeDefined();
    expect(res.status).toBe(200);
    expect(res.result).toBeDefined();
    res.result.api_types.forEach((apiType) => {
      expect(apiType.type).not.toEqual('');
    });
  });

  test('listAvailableServiceOperations() with Resource Type', async () => {
    const params = {
      serviceName: 'iam-access-management',
      resourceType: 'customRole',
      transactionId: uuidv4(),
    };

    const res = await contextBasedRestrictionsService.listAvailableServiceOperations(params);
    expect(res).toBeDefined();
    expect(res.status).toBe(200);
    expect(res.result).toBeDefined();
    res.result.api_types.forEach((apiType) => {
      expect(apiType.type).not.toEqual('');
    });
  });

  test('listAvailableServiceOperations() with mutual exclusion error', async () => {
    const params = {
      serviceName: 'iam-access-management',
      serviceGroupId: 'IAM',
      transactionId: uuidv4(),
    };

    await expect(
      contextBasedRestrictionsService.listAvailableServiceOperations(params)
    ).rejects.toMatchObject({
      'message':
        "The following query parameters are mutually exclusive: 'service_group_id, service_name'. Specify exactly one of the mutually exclusive parameters and try your request again.",
    });
  });

  test('createZoneAssignment() - Create a zone assignment', async () => {
    const enterpriseTargetModel = {
      type: 'Account',
      id: targetAccountId,
    };

    const zoneAssignmentZoneSpecModel = {
      id: zoneId,
    };

    const params = {
      accountId,
      target: enterpriseTargetModel,
      zones: [zoneAssignmentZoneSpecModel],
      transactionId: uuidv4(),
    };

    let res;
    try {
      res = await contextBasedRestrictionsService.createZoneAssignment(params);
    } catch (err) {
      console.warn(err);
    }

    expect(res).toBeDefined();
    expect(res.status).toBe(201);
    expect(res.result).toBeDefined();
    expect(res.result.assignments).toBeDefined();

    zoneAssignmentId = res.result.assignments[0].id;
    zoneAssignmentEtag = res.headers.etag;
  });

  test('createZoneAssignment() - Create a zone assignment with "missing accountId" error', async () => {
    // The zone assignment could not be created because the request body is empty.

    const params = {
      transactionId: uuidv4(),
    };

    await expect(
      contextBasedRestrictionsService.createZoneAssignment(params)
    ).rejects.toMatchObject({
      status: 400,
    });
  });

  test('listZoneAssignments() - List zone assignments', async () => {
    const params = {
      accountId,
      zoneId,
      transactionId: uuidv4(),
    };

    const res = await contextBasedRestrictionsService.listZoneAssignments(params);
    expect(res).toBeDefined();
    expect(res.status).toBe(200);
    expect(res.result).toBeDefined();
  });

  test('listZoneAssignments() - List zone assignments with "invalid AccountID parameter" error', async () => {
    // The zone assignments could not be retrieved due to an invalid accountId.

    const params = {
      accountId: invalidID,
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.listZoneAssignments(params)).rejects.toMatchObject(
      {
        status: 400,
      }
    );
  });

  test('listZoneAssignments() - List zone assignments with "Missing required parameters: accountId" error', async () => {
    // The zone assignments could not be retrieved due to missing accountId.

    const params = {
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.listZoneAssignments(params)).rejects.toMatchObject(
      {
        'message': 'Parameter validation errors:\n  Missing required parameters: accountId',
      }
    );
  });

  test('getZoneAssignment() - Get the specified zone assignment', async () => {
    const params = {
      zoneAssignmentId,
      transactionId: uuidv4(),
    };

    const res = await contextBasedRestrictionsService.getZoneAssignment(params);
    expect(res).toBeDefined();
    expect(res.status).toBe(200);
    expect(res.result).toBeDefined();

    zoneAssignmentEtag = res.headers.etag;
  });

  test('getZoneAssignment() - Get zone assignment with "Missing required parameters: zoneAssignmentId" error', async () => {
    // The zone assignment could not be found due to missing zone assignment ID.

    const params = {
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.getZoneAssignment(params)).rejects.toMatchObject({
      'message': 'Parameter validation errors:\n  Missing required parameters: zoneAssignmentId',
    });
  });

  test('getZoneAssignment() - Get zone assignment with "zone assignment not found" error', async () => {
    // The zone assignment could not be found due to unexisting zone assignment ID.

    const params = {
      zoneAssignmentId: unexistingZoneAssignmentId,
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.getZoneAssignment(params)).rejects.toMatchObject({
      status: 404,
    });
  });

  test('patchZoneAssignment() - Update the specified zone assignment', async () => {
    const params = {
      zoneAssignmentId,
      ifMatch: zoneAssignmentEtag,
      transactionId: uuidv4(),
    };

    const res = await contextBasedRestrictionsService.patchZoneAssignment(params);
    expect(res).toBeDefined();
    expect(res.status).toBe(200);
    expect(res.result).toBeDefined();
  });

  test('patchZoneAssignment() - Update zone assignment with "Missing required parameters: ifMatch" error', async () => {
    // The zone assignment could not be updated due to missing required parameter: ifMatch.

    const params = {
      zoneAssignmentId,
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.patchZoneAssignment(params)).rejects.toMatchObject(
      {
        'message': 'Parameter validation errors:\n  Missing required parameters: ifMatch',
      }
    );
  });

  test('patchZoneAssignment() - Update zone assignment with "zone assignment not found" error', async () => {
    // The zone assignment could not be updated because it does not exist.

    const params = {
      zoneAssignmentId: unexistingZoneAssignmentId,
      ifMatch: zoneAssignmentEtag,
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.patchZoneAssignment(params)).rejects.toMatchObject(
      {
        status: 404,
      }
    );
  });

  test('deleteZoneAssignment() - Delete zone assignment with "Missing required parameters: zoneAssignmentId" error', async () => {
    // The zone assignment could not be deleted due to missing zone assignment ID.
    const params = {
      transactionId: uuidv4(),
    };

    await expect(
      contextBasedRestrictionsService.deleteZoneAssignment(params)
    ).rejects.toMatchObject({
      'message': 'Parameter validation errors:\n  Missing required parameters: zoneAssignmentId',
    });
  });

  test('deleteZoneAssignment() - Delete zone assignment with "zone assignment not found" error', async () => {
    // The zone assignment could not be deleted due to unexisting zone assignment ID.
    const params = {
      zoneAssignmentId: unexistingZoneAssignmentId,
      transactionId: uuidv4(),
    };

    await expect(
      contextBasedRestrictionsService.deleteZoneAssignment(params)
    ).rejects.toMatchObject({
      status: 404,
    });
  });

  test(
    'deleteZoneAssignment() - Delete the specified zone assignment',
    async () => {
      const params = {
        zoneAssignmentId,
        transactionId: uuidv4(),
      };

      const res = await contextBasedRestrictionsService.deleteZoneAssignment(params);
      expect(res).toBeDefined();
      expect(res.status).toBe(200);
      expect(res.result).toBeDefined();

      // The deletion is processed asynchronously, and a zone can't be deleted while an
      // assignment still references it. Wait until the assignment is gone (404).
      let getStatus = 200;
      for (let attempt = 0; attempt < 30 && getStatus !== 404; attempt += 1) {
        try {
          await contextBasedRestrictionsService.getZoneAssignment({
            zoneAssignmentId,
            transactionId: uuidv4(),
          });
          getStatus = 200;
        } catch (err) {
          getStatus = err.status;
        }
        if (getStatus !== 404) {
          await new Promise((resolve) => setTimeout(resolve, 2000));
        }
      }
      expect(getStatus).toBe(404);
    },
    timeout
  );

  test('deleteRule() - Delete rule with "Missing required parameters: ruleId" error', async () => {
    // The rule could not be deleted due to unexisting ruleId.
    const params = {
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.deleteRule(params)).rejects.toMatchObject({
      'message': 'Parameter validation errors:\n  Missing required parameters: ruleId',
    });
  });

  test('deleteRule() - Delete rule with "rule not found" error', async () => {
    // The rule could not be deleted due to unexisting rule ID.
    const params = {
      ruleId: unexistingRuleId,
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.deleteRule(params)).rejects.toMatchObject({
      status: 404,
    });
  });

  test('deleteRule() - Delete the specified zone', async () => {
    const params = {
      ruleId,
      transactionId: uuidv4(),
    };

    const res = await contextBasedRestrictionsService.deleteRule(params);
    expect(res).toBeDefined();
    expect(res.status).toBe(204);
    expect(res.result).toBeDefined();
  });

  test('deleteZone() - Delete zone with "zone not found" error', async () => {
    // The zone could not be deleted due to unexisting zone ID.
    const params = {
      zoneId: unexistingZoneId,
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.deleteZone(params)).rejects.toMatchObject({
      status: 404,
    });
  });

  test('deleteZone() - Delete zone with "Missing required parameters: zoneId" error', async () => {
    // The zone could not be deleted due to missing zone ID.
    const params = {
      transactionId: uuidv4(),
    };

    await expect(contextBasedRestrictionsService.deleteZone(params)).rejects.toMatchObject({
      'message': 'Parameter validation errors:\n  Missing required parameters: zoneId',
    });
  });

  test('deleteZone() - Delete the specified zone', async () => {
    const params = {
      zoneId,
      xCorrelationId: uuidv4(),
    };

    const res = await contextBasedRestrictionsService.deleteZone(params);
    expect(res).toBeDefined();
    expect(res.status).toBe(204);
    expect(res.result).toBeDefined();
  });
});
