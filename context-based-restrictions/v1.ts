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

/**
 * IBM OpenAPI SDK Code Generator Version: 3.117.2-f568b7d6-20261016-181021
 */

/* eslint-disable max-classes-per-file */
/* eslint-disable no-await-in-loop */

import * as extend from 'extend';
import { IncomingHttpHeaders, OutgoingHttpHeaders } from 'http';
import {
  AbortSignal,
  Authenticator,
  BaseService,
  UserOptions,
  getAuthenticatorFromEnvironment,
  getQueryParam,
  validateParams,
} from 'ibm-cloud-sdk-core';
import { getSdkHeaders } from '../lib/common';

/**
 * With the Context Based Restrictions API, you can:
 * * Create, list, get, replace, and delete network zones
 * * Create, list, get, replace, and delete context-based restriction rules
 * * Get account settings
 *
 * API Version: 1.0.1
 */

class ContextBasedRestrictionsV1 extends BaseService {
  static DEFAULT_SERVICE_URL: string = 'https://cbr.cloud.ibm.com';

  static DEFAULT_SERVICE_NAME: string = 'context_based_restrictions';

  /*************************
   * Factory method
   ************************/

  /**
   * Constructs an instance of ContextBasedRestrictionsV1 with passed in options and external configuration.
   *
   * @param {UserOptions} [options] - The parameters to send to the service.
   * @param {string} [options.serviceName] - The name of the service to configure
   * @param {Authenticator} [options.authenticator] - The Authenticator object used to authenticate requests to the service
   * @param {string} [options.serviceUrl] - The base URL for the service
   * @returns {ContextBasedRestrictionsV1}
   */

  public static newInstance(options: UserOptions): ContextBasedRestrictionsV1 {
    options = options || {};

    if (!options.serviceName) {
      options.serviceName = this.DEFAULT_SERVICE_NAME;
    }
    if (!options.authenticator) {
      options.authenticator = getAuthenticatorFromEnvironment(options.serviceName);
    }
    const service = new ContextBasedRestrictionsV1(options);
    service.configureService(options.serviceName);
    if (options.serviceUrl) {
      service.setServiceUrl(options.serviceUrl);
    }
    return service;
  }

  /**
   * Construct a ContextBasedRestrictionsV1 object.
   *
   * @param {Object} options - Options for the service.
   * @param {string} [options.serviceUrl] - The base URL for the service
   * @param {OutgoingHttpHeaders} [options.headers] - Default headers that shall be included with every request to the service.
   * @param {Authenticator} options.authenticator - The Authenticator object used to authenticate requests to the service
   * @constructor
   * @returns {ContextBasedRestrictionsV1}
   */
  constructor(options: UserOptions) {
    options = options || {};

    super(options);
    if (options.serviceUrl) {
      this.setServiceUrl(options.serviceUrl);
    } else {
      this.setServiceUrl(ContextBasedRestrictionsV1.DEFAULT_SERVICE_URL);
    }
  }

  /*************************
   * zones
   ************************/

  /**
   * Create a network zone.
   *
   * This operation creates a network zone for the specified account.
   *
   * @param {Object} [params] - The parameters to send to the service.
   * @param {string} [params.name] - The name of the zone.
   * @param {string} [params.accountId] - The id of the account owning this zone.
   * @param {Address[]} [params.addresses] - The list of addresses in the zone.
   * @param {string} [params.description] - The description of the zone.
   * @param {Address[]} [params.excluded] - The list of excluded addresses in the zone. Only addresses of type
   * `ipAddress`, `ipRange`, and `subnet` can be excluded.
   * @param {string} [params.xCorrelationId] - The supplied or generated value of this header is logged for a request
   * and repeated in a response header for the corresponding response. The same value is used for downstream requests
   * and retries of those requests. If a value of this headers is not supplied in a request, the service generates a
   * random (version 4) UUID.
   * @param {string} [params.transactionId] - Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id`
   * header. It is supported for backward compatibility with other IBM platform services that support the
   * `Transaction-Id` header only. If both `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has
   * the precedence over `Transaction-Id`.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.Zone>>}
   */
  public createZone(
    params?: ContextBasedRestrictionsV1.CreateZoneParams
  ): Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.Zone>> {
    const _params = { ...params };
    const _requiredParams = [];
    const _validParams = [
      'name',
      'accountId',
      'addresses',
      'description',
      'excluded',
      'xCorrelationId',
      'transactionId',
      'signal',
      'headers',
    ];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const body = {
      'name': _params.name,
      'account_id': _params.accountId,
      'addresses': _params.addresses,
      'description': _params.description,
      'excluded': _params.excluded,
    };

    const sdkHeaders = getSdkHeaders(
      ContextBasedRestrictionsV1.DEFAULT_SERVICE_NAME,
      'v1',
      'createZone'
    );

    const parameters = {
      options: {
        url: '/v1/zones',
        method: 'POST',
        body,
      },
      defaultOptions: extend(true, {}, this.baseOptions, {
        headers: extend(
          true,
          sdkHeaders,
          this.baseOptions.headers,
          {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'X-Correlation-Id': _params.xCorrelationId,
            'Transaction-Id': _params.transactionId,
          },
          _params.headers
        ),
        axiosOptions: {
          signal: _params.signal,
        },
      }),
    };

    return this.createRequest(parameters);
  }

  /**
   * List network zones.
   *
   * This operation lists network zones in the specified account.
   *
   * @param {Object} params - The parameters to send to the service.
   * @param {string} params.accountId - The ID of the managing account.
   * @param {string} [params.xCorrelationId] - The supplied or generated value of this header is logged for a request
   * and repeated in a response header for the corresponding response. The same value is used for downstream requests
   * and retries of those requests. If a value of this headers is not supplied in a request, the service generates a
   * random (version 4) UUID.
   * @param {string} [params.transactionId] - Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id`
   * header. It is supported for backward compatibility with other IBM platform services that support the
   * `Transaction-Id` header only. If both `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has
   * the precedence over `Transaction-Id`.
   * @param {string} [params.name] - The name of the zone.
   * @param {string} [params.sort] - Sorts results by using a valid sort field. To learn more, see
   * [Sorting](https://cloud.ibm.com/docs/api-handbook?topic=api-handbook-sorting).
   * @param {number} [params.limit] - The number of resources to return. To learn more, see
   * [Pagination](https://cloud.ibm.com/docs/api-handbook?topic=api-handbook-pagination).
   * @param {string} [params.start] - The page token query parameter which determine which zone to start the page on or
   * after. To learn more, see [Pagination](https://cloud.ibm.com/docs/api-handbook?topic=api-handbook-pagination).
   * @param {string} [params.view] - The zone listing view:
   *   * `summary` - Returns summary zone definitions with address previews. This is the default.
   *   * `full` - Returns full zone definitions with all addresses. Requires the `limit` query parameter.
   * @param {string} [params.sharing] - Filter zones by their sharing status relative to the requesting account. If
   * omitted, all zones accessible to the account are returned (both local and received).
   *   * `local` - Returns only zones owned by this account
   *   * `local_shared` - Returns only zones owned by this account that are shared with at least one other account
   *   * `local_not_shared` - Returns only zones owned by this account that are not shared with any other account
   *   * `received` - Returns only zones that another account has shared with this account.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.ZoneList>>}
   */
  public listZones(
    params: ContextBasedRestrictionsV1.ListZonesParams
  ): Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.ZoneList>> {
    const _params = { ...params };
    const _requiredParams = ['accountId'];
    const _validParams = [
      'accountId',
      'xCorrelationId',
      'transactionId',
      'name',
      'sort',
      'limit',
      'start',
      'view',
      'sharing',
      'signal',
      'headers',
    ];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const query = {
      'account_id': _params.accountId,
      'name': _params.name,
      'sort': _params.sort,
      'limit': _params.limit,
      'start': _params.start,
      'view': _params.view,
      'sharing': _params.sharing,
    };

    const sdkHeaders = getSdkHeaders(
      ContextBasedRestrictionsV1.DEFAULT_SERVICE_NAME,
      'v1',
      'listZones'
    );

    const parameters = {
      options: {
        url: '/v1/zones',
        method: 'GET',
        qs: query,
      },
      defaultOptions: extend(true, {}, this.baseOptions, {
        headers: extend(
          true,
          sdkHeaders,
          this.baseOptions.headers,
          {
            'Accept': 'application/json',
            'X-Correlation-Id': _params.xCorrelationId,
            'Transaction-Id': _params.transactionId,
          },
          _params.headers
        ),
        axiosOptions: {
          signal: _params.signal,
        },
      }),
    };

    return this.createRequest(parameters);
  }

  /**
   * Get a network zone.
   *
   * This operation retrieves the network zone identified by the specified zone ID.
   *
   * @param {Object} params - The parameters to send to the service.
   * @param {string} params.zoneId - The ID of a zone.
   * @param {string} [params.xCorrelationId] - The supplied or generated value of this header is logged for a request
   * and repeated in a response header for the corresponding response. The same value is used for downstream requests
   * and retries of those requests. If a value of this headers is not supplied in a request, the service generates a
   * random (version 4) UUID.
   * @param {string} [params.transactionId] - Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id`
   * header. It is supported for backward compatibility with other IBM platform services that support the
   * `Transaction-Id` header only. If both `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has
   * the precedence over `Transaction-Id`.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.Zone>>}
   */
  public getZone(
    params: ContextBasedRestrictionsV1.GetZoneParams
  ): Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.Zone>> {
    const _params = { ...params };
    const _requiredParams = ['zoneId'];
    const _validParams = ['zoneId', 'xCorrelationId', 'transactionId', 'signal', 'headers'];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const path = {
      'zone_id': _params.zoneId,
    };

    const sdkHeaders = getSdkHeaders(
      ContextBasedRestrictionsV1.DEFAULT_SERVICE_NAME,
      'v1',
      'getZone'
    );

    const parameters = {
      options: {
        url: '/v1/zones/{zone_id}',
        method: 'GET',
        path,
      },
      defaultOptions: extend(true, {}, this.baseOptions, {
        headers: extend(
          true,
          sdkHeaders,
          this.baseOptions.headers,
          {
            'Accept': 'application/json',
            'X-Correlation-Id': _params.xCorrelationId,
            'Transaction-Id': _params.transactionId,
          },
          _params.headers
        ),
        axiosOptions: {
          signal: _params.signal,
        },
      }),
    };

    return this.createRequest(parameters);
  }

  /**
   * Replace a network zone.
   *
   * This operation replaces the network zone identified by the specified zone ID. Partial updates are not supported.
   * The entire network zone object must be replaced.
   *
   * @param {Object} params - The parameters to send to the service.
   * @param {string} params.zoneId - The ID of a zone.
   * @param {string} params.ifMatch - The current revision of the resource being updated. This can be found in the
   * Create/Get/Update resource response ETag header.
   * @param {string} [params.name] - The name of the zone.
   * @param {string} [params.accountId] - The id of the account owning this zone.
   * @param {Address[]} [params.addresses] - The list of addresses in the zone.
   * @param {string} [params.description] - The description of the zone.
   * @param {Address[]} [params.excluded] - The list of excluded addresses in the zone. Only addresses of type
   * `ipAddress`, `ipRange`, and `subnet` can be excluded.
   * @param {string} [params.xCorrelationId] - The supplied or generated value of this header is logged for a request
   * and repeated in a response header for the corresponding response. The same value is used for downstream requests
   * and retries of those requests. If a value of this headers is not supplied in a request, the service generates a
   * random (version 4) UUID.
   * @param {string} [params.transactionId] - Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id`
   * header. It is supported for backward compatibility with other IBM platform services that support the
   * `Transaction-Id` header only. If both `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has
   * the precedence over `Transaction-Id`.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.Zone>>}
   */
  public replaceZone(
    params: ContextBasedRestrictionsV1.ReplaceZoneParams
  ): Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.Zone>> {
    const _params = { ...params };
    const _requiredParams = ['zoneId', 'ifMatch'];
    const _validParams = [
      'zoneId',
      'ifMatch',
      'name',
      'accountId',
      'addresses',
      'description',
      'excluded',
      'xCorrelationId',
      'transactionId',
      'signal',
      'headers',
    ];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const body = {
      'name': _params.name,
      'account_id': _params.accountId,
      'addresses': _params.addresses,
      'description': _params.description,
      'excluded': _params.excluded,
    };

    const path = {
      'zone_id': _params.zoneId,
    };

    const sdkHeaders = getSdkHeaders(
      ContextBasedRestrictionsV1.DEFAULT_SERVICE_NAME,
      'v1',
      'replaceZone'
    );

    const parameters = {
      options: {
        url: '/v1/zones/{zone_id}',
        method: 'PUT',
        body,
        path,
      },
      defaultOptions: extend(true, {}, this.baseOptions, {
        headers: extend(
          true,
          sdkHeaders,
          this.baseOptions.headers,
          {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'If-Match': _params.ifMatch,
            'X-Correlation-Id': _params.xCorrelationId,
            'Transaction-Id': _params.transactionId,
          },
          _params.headers
        ),
        axiosOptions: {
          signal: _params.signal,
        },
      }),
    };

    return this.createRequest(parameters);
  }

  /**
   * Delete a network zone.
   *
   * This operation deletes the network zone identified by the specified zone ID.
   *
   * @param {Object} params - The parameters to send to the service.
   * @param {string} params.zoneId - The ID of a zone.
   * @param {string} [params.xCorrelationId] - The supplied or generated value of this header is logged for a request
   * and repeated in a response header for the corresponding response. The same value is used for downstream requests
   * and retries of those requests. If a value of this headers is not supplied in a request, the service generates a
   * random (version 4) UUID.
   * @param {string} [params.transactionId] - Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id`
   * header. It is supported for backward compatibility with other IBM platform services that support the
   * `Transaction-Id` header only. If both `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has
   * the precedence over `Transaction-Id`.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.EmptyObject>>}
   */
  public deleteZone(
    params: ContextBasedRestrictionsV1.DeleteZoneParams
  ): Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.EmptyObject>> {
    const _params = { ...params };
    const _requiredParams = ['zoneId'];
    const _validParams = ['zoneId', 'xCorrelationId', 'transactionId', 'signal', 'headers'];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const path = {
      'zone_id': _params.zoneId,
    };

    const sdkHeaders = getSdkHeaders(
      ContextBasedRestrictionsV1.DEFAULT_SERVICE_NAME,
      'v1',
      'deleteZone'
    );

    const parameters = {
      options: {
        url: '/v1/zones/{zone_id}',
        method: 'DELETE',
        path,
      },
      defaultOptions: extend(true, {}, this.baseOptions, {
        headers: extend(
          true,
          sdkHeaders,
          this.baseOptions.headers,
          {
            'X-Correlation-Id': _params.xCorrelationId,
            'Transaction-Id': _params.transactionId,
          },
          _params.headers
        ),
        axiosOptions: {
          signal: _params.signal,
        },
      }),
    };

    return this.createRequest(parameters);
  }

  /**
   * List available service reference targets.
   *
   * This operation lists all available service reference targets.
   *
   * @param {Object} [params] - The parameters to send to the service.
   * @param {string} [params.xCorrelationId] - The supplied or generated value of this header is logged for a request
   * and repeated in a response header for the corresponding response. The same value is used for downstream requests
   * and retries of those requests. If a value of this headers is not supplied in a request, the service generates a
   * random (version 4) UUID.
   * @param {string} [params.transactionId] - Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id`
   * header. It is supported for backward compatibility with other IBM platform services that support the
   * `Transaction-Id` header only. If both `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has
   * the precedence over `Transaction-Id`.
   * @param {string} [params.type] - Specifies the types of services to retrieve.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.ServiceRefTargetList>>}
   */
  public listAvailableServicerefTargets(
    params?: ContextBasedRestrictionsV1.ListAvailableServicerefTargetsParams
  ): Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.ServiceRefTargetList>> {
    const _params = { ...params };
    const _requiredParams = [];
    const _validParams = ['xCorrelationId', 'transactionId', 'type', 'signal', 'headers'];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const query = {
      'type': _params.type,
    };

    const sdkHeaders = getSdkHeaders(
      ContextBasedRestrictionsV1.DEFAULT_SERVICE_NAME,
      'v1',
      'listAvailableServicerefTargets'
    );

    const parameters = {
      options: {
        url: '/v1/zones/serviceref_targets',
        method: 'GET',
        qs: query,
      },
      defaultOptions: extend(true, {}, this.baseOptions, {
        headers: extend(
          true,
          sdkHeaders,
          this.baseOptions.headers,
          {
            'Accept': 'application/json',
            'X-Correlation-Id': _params.xCorrelationId,
            'Transaction-Id': _params.transactionId,
          },
          _params.headers
        ),
        axiosOptions: {
          signal: _params.signal,
        },
      }),
    };

    return this.createRequest(parameters);
  }

  /**
   * Get service reference target for a specified service name.
   *
   * This operation gets the service reference target for a specified service name.
   *
   * @param {Object} params - The parameters to send to the service.
   * @param {string} params.serviceName - The name of a service.
   * @param {string} [params.xCorrelationId] - The supplied or generated value of this header is logged for a request
   * and repeated in a response header for the corresponding response. The same value is used for downstream requests
   * and retries of those requests. If a value of this headers is not supplied in a request, the service generates a
   * random (version 4) UUID.
   * @param {string} [params.transactionId] - Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id`
   * header. It is supported for backward compatibility with other IBM platform services that support the
   * `Transaction-Id` header only. If both `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has
   * the precedence over `Transaction-Id`.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.ServiceRefTarget>>}
   */
  public getServicerefTarget(
    params: ContextBasedRestrictionsV1.GetServicerefTargetParams
  ): Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.ServiceRefTarget>> {
    const _params = { ...params };
    const _requiredParams = ['serviceName'];
    const _validParams = ['serviceName', 'xCorrelationId', 'transactionId', 'signal', 'headers'];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const path = {
      'service_name': _params.serviceName,
    };

    const sdkHeaders = getSdkHeaders(
      ContextBasedRestrictionsV1.DEFAULT_SERVICE_NAME,
      'v1',
      'getServicerefTarget'
    );

    const parameters = {
      options: {
        url: '/v1/zones/serviceref_targets/{service_name}',
        method: 'GET',
        path,
      },
      defaultOptions: extend(true, {}, this.baseOptions, {
        headers: extend(
          true,
          sdkHeaders,
          this.baseOptions.headers,
          {
            'Accept': 'application/json',
            'X-Correlation-Id': _params.xCorrelationId,
            'Transaction-Id': _params.transactionId,
          },
          _params.headers
        ),
        axiosOptions: {
          signal: _params.signal,
        },
      }),
    };

    return this.createRequest(parameters);
  }
  /*************************
   * rules
   ************************/

  /**
   * Create a rule.
   *
   * This operation creates a rule for the specified account.
   *
   * @param {Object} [params] - The parameters to send to the service.
   * @param {RuleContext[]} [params.contexts] - The contexts this rule applies to.
   * @param {Resource[]} [params.resources] - The resources this rule apply to.
   * @param {string} [params.description] - The description of the rule.
   * @param {NewRuleOperations} [params.operations] - The operations this rule applies to.
   * @param {string} [params.enforcementMode] - The rule enforcement mode:
   *  * `enabled` - The restrictions are enforced and reported. This is the default.
   *  * `disabled` - The restrictions are disabled. Nothing is enforced or reported.
   *  * `report` - The restrictions are evaluated and reported, but not enforced.
   * @param {string} [params.xCorrelationId] - The supplied or generated value of this header is logged for a request
   * and repeated in a response header for the corresponding response. The same value is used for downstream requests
   * and retries of those requests. If a value of this headers is not supplied in a request, the service generates a
   * random (version 4) UUID.
   * @param {string} [params.transactionId] - Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id`
   * header. It is supported for backward compatibility with other IBM platform services that support the
   * `Transaction-Id` header only. If both `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has
   * the precedence over `Transaction-Id`.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.Rule>>}
   */
  public createRule(
    params?: ContextBasedRestrictionsV1.CreateRuleParams
  ): Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.Rule>> {
    const _params = { ...params };
    const _requiredParams = [];
    const _validParams = [
      'contexts',
      'resources',
      'description',
      'operations',
      'enforcementMode',
      'xCorrelationId',
      'transactionId',
      'signal',
      'headers',
    ];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const body = {
      'contexts': _params.contexts,
      'resources': _params.resources,
      'description': _params.description,
      'operations': _params.operations,
      'enforcement_mode': _params.enforcementMode,
    };

    const sdkHeaders = getSdkHeaders(
      ContextBasedRestrictionsV1.DEFAULT_SERVICE_NAME,
      'v1',
      'createRule'
    );

    const parameters = {
      options: {
        url: '/v1/rules',
        method: 'POST',
        body,
      },
      defaultOptions: extend(true, {}, this.baseOptions, {
        headers: extend(
          true,
          sdkHeaders,
          this.baseOptions.headers,
          {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'X-Correlation-Id': _params.xCorrelationId,
            'Transaction-Id': _params.transactionId,
          },
          _params.headers
        ),
        axiosOptions: {
          signal: _params.signal,
        },
      }),
    };

    return this.createRequest(parameters);
  }

  /**
   * List rules.
   *
   * This operation lists rules in the specified account.
   *
   * @param {Object} params - The parameters to send to the service.
   * @param {string} params.accountId - The ID of the managing account.
   * @param {string} [params.xCorrelationId] - The supplied or generated value of this header is logged for a request
   * and repeated in a response header for the corresponding response. The same value is used for downstream requests
   * and retries of those requests. If a value of this headers is not supplied in a request, the service generates a
   * random (version 4) UUID.
   * @param {string} [params.transactionId] - Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id`
   * header. It is supported for backward compatibility with other IBM platform services that support the
   * `Transaction-Id` header only. If both `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has
   * the precedence over `Transaction-Id`.
   * @param {string} [params.region] - The `region` resource attribute.
   * @param {string} [params.resource] - The `resource` resource attribute.
   * @param {string} [params.resourceType] - The `resourceType` resource attribute.
   * @param {string} [params.serviceInstance] - The `serviceInstance` resource attribute.
   * @param {string} [params.serviceName] - The `serviceName` resource attribute.
   * @param {string} [params.serviceType] - The rule's `serviceType` resource attribute.
   * @param {string} [params.serviceGroupId] - The rule's `service_group_id` resource attribute.
   * @param {string} [params.zoneId] - The globally unique ID of the zone.
   * @param {string} [params.sort] - Sorts results by using a valid sort field. To learn more, see
   * [Sorting](https://cloud.ibm.com/docs/api-handbook?topic=api-handbook-sorting).
   * @param {string} [params.enforcementMode] - The rule's `enforcement_mode` attribute.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.RuleList>>}
   */
  public listRules(
    params: ContextBasedRestrictionsV1.ListRulesParams
  ): Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.RuleList>> {
    const _params = { ...params };
    const _requiredParams = ['accountId'];
    const _validParams = [
      'accountId',
      'xCorrelationId',
      'transactionId',
      'region',
      'resource',
      'resourceType',
      'serviceInstance',
      'serviceName',
      'serviceType',
      'serviceGroupId',
      'zoneId',
      'sort',
      'enforcementMode',
      'signal',
      'headers',
    ];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const query = {
      'account_id': _params.accountId,
      'region': _params.region,
      'resource': _params.resource,
      'resource_type': _params.resourceType,
      'service_instance': _params.serviceInstance,
      'service_name': _params.serviceName,
      'service_type': _params.serviceType,
      'service_group_id': _params.serviceGroupId,
      'zone_id': _params.zoneId,
      'sort': _params.sort,
      'enforcement_mode': _params.enforcementMode,
    };

    const sdkHeaders = getSdkHeaders(
      ContextBasedRestrictionsV1.DEFAULT_SERVICE_NAME,
      'v1',
      'listRules'
    );

    const parameters = {
      options: {
        url: '/v1/rules',
        method: 'GET',
        qs: query,
      },
      defaultOptions: extend(true, {}, this.baseOptions, {
        headers: extend(
          true,
          sdkHeaders,
          this.baseOptions.headers,
          {
            'Accept': 'application/json',
            'X-Correlation-Id': _params.xCorrelationId,
            'Transaction-Id': _params.transactionId,
          },
          _params.headers
        ),
        axiosOptions: {
          signal: _params.signal,
        },
      }),
    };

    return this.createRequest(parameters);
  }

  /**
   * Get a rule.
   *
   * This operation retrieves the rule identified by the specified rule ID.
   *
   * @param {Object} params - The parameters to send to the service.
   * @param {string} params.ruleId - The ID of a rule.
   * @param {string} [params.xCorrelationId] - The supplied or generated value of this header is logged for a request
   * and repeated in a response header for the corresponding response. The same value is used for downstream requests
   * and retries of those requests. If a value of this headers is not supplied in a request, the service generates a
   * random (version 4) UUID.
   * @param {string} [params.transactionId] - Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id`
   * header. It is supported for backward compatibility with other IBM platform services that support the
   * `Transaction-Id` header only. If both `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has
   * the precedence over `Transaction-Id`.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.Rule>>}
   */
  public getRule(
    params: ContextBasedRestrictionsV1.GetRuleParams
  ): Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.Rule>> {
    const _params = { ...params };
    const _requiredParams = ['ruleId'];
    const _validParams = ['ruleId', 'xCorrelationId', 'transactionId', 'signal', 'headers'];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const path = {
      'rule_id': _params.ruleId,
    };

    const sdkHeaders = getSdkHeaders(
      ContextBasedRestrictionsV1.DEFAULT_SERVICE_NAME,
      'v1',
      'getRule'
    );

    const parameters = {
      options: {
        url: '/v1/rules/{rule_id}',
        method: 'GET',
        path,
      },
      defaultOptions: extend(true, {}, this.baseOptions, {
        headers: extend(
          true,
          sdkHeaders,
          this.baseOptions.headers,
          {
            'Accept': 'application/json',
            'X-Correlation-Id': _params.xCorrelationId,
            'Transaction-Id': _params.transactionId,
          },
          _params.headers
        ),
        axiosOptions: {
          signal: _params.signal,
        },
      }),
    };

    return this.createRequest(parameters);
  }

  /**
   * Replace a rule.
   *
   * This operation replaces the rule identified by the specified rule ID. Partial updates are not supported. The entire
   * rule object must be replaced.
   *
   * @param {Object} params - The parameters to send to the service.
   * @param {string} params.ruleId - The ID of a rule.
   * @param {string} params.ifMatch - The current revision of the resource being updated. This can be found in the
   * Create/Get/Update resource response ETag header.
   * @param {RuleContext[]} [params.contexts] - The contexts this rule applies to.
   * @param {Resource[]} [params.resources] - The resources this rule apply to.
   * @param {string} [params.description] - The description of the rule.
   * @param {NewRuleOperations} [params.operations] - The operations this rule applies to.
   * @param {string} [params.enforcementMode] - The rule enforcement mode:
   *  * `enabled` - The restrictions are enforced and reported. This is the default.
   *  * `disabled` - The restrictions are disabled. Nothing is enforced or reported.
   *  * `report` - The restrictions are evaluated and reported, but not enforced.
   * @param {string} [params.xCorrelationId] - The supplied or generated value of this header is logged for a request
   * and repeated in a response header for the corresponding response. The same value is used for downstream requests
   * and retries of those requests. If a value of this headers is not supplied in a request, the service generates a
   * random (version 4) UUID.
   * @param {string} [params.transactionId] - Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id`
   * header. It is supported for backward compatibility with other IBM platform services that support the
   * `Transaction-Id` header only. If both `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has
   * the precedence over `Transaction-Id`.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.Rule>>}
   */
  public replaceRule(
    params: ContextBasedRestrictionsV1.ReplaceRuleParams
  ): Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.Rule>> {
    const _params = { ...params };
    const _requiredParams = ['ruleId', 'ifMatch'];
    const _validParams = [
      'ruleId',
      'ifMatch',
      'contexts',
      'resources',
      'description',
      'operations',
      'enforcementMode',
      'xCorrelationId',
      'transactionId',
      'signal',
      'headers',
    ];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const body = {
      'contexts': _params.contexts,
      'resources': _params.resources,
      'description': _params.description,
      'operations': _params.operations,
      'enforcement_mode': _params.enforcementMode,
    };

    const path = {
      'rule_id': _params.ruleId,
    };

    const sdkHeaders = getSdkHeaders(
      ContextBasedRestrictionsV1.DEFAULT_SERVICE_NAME,
      'v1',
      'replaceRule'
    );

    const parameters = {
      options: {
        url: '/v1/rules/{rule_id}',
        method: 'PUT',
        body,
        path,
      },
      defaultOptions: extend(true, {}, this.baseOptions, {
        headers: extend(
          true,
          sdkHeaders,
          this.baseOptions.headers,
          {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'If-Match': _params.ifMatch,
            'X-Correlation-Id': _params.xCorrelationId,
            'Transaction-Id': _params.transactionId,
          },
          _params.headers
        ),
        axiosOptions: {
          signal: _params.signal,
        },
      }),
    };

    return this.createRequest(parameters);
  }

  /**
   * Delete a rule.
   *
   * This operation deletes the rule identified by the specified rule ID.
   *
   * @param {Object} params - The parameters to send to the service.
   * @param {string} params.ruleId - The ID of a rule.
   * @param {string} [params.xCorrelationId] - The supplied or generated value of this header is logged for a request
   * and repeated in a response header for the corresponding response. The same value is used for downstream requests
   * and retries of those requests. If a value of this headers is not supplied in a request, the service generates a
   * random (version 4) UUID.
   * @param {string} [params.transactionId] - Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id`
   * header. It is supported for backward compatibility with other IBM platform services that support the
   * `Transaction-Id` header only. If both `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has
   * the precedence over `Transaction-Id`.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.EmptyObject>>}
   */
  public deleteRule(
    params: ContextBasedRestrictionsV1.DeleteRuleParams
  ): Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.EmptyObject>> {
    const _params = { ...params };
    const _requiredParams = ['ruleId'];
    const _validParams = ['ruleId', 'xCorrelationId', 'transactionId', 'signal', 'headers'];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const path = {
      'rule_id': _params.ruleId,
    };

    const sdkHeaders = getSdkHeaders(
      ContextBasedRestrictionsV1.DEFAULT_SERVICE_NAME,
      'v1',
      'deleteRule'
    );

    const parameters = {
      options: {
        url: '/v1/rules/{rule_id}',
        method: 'DELETE',
        path,
      },
      defaultOptions: extend(true, {}, this.baseOptions, {
        headers: extend(
          true,
          sdkHeaders,
          this.baseOptions.headers,
          {
            'X-Correlation-Id': _params.xCorrelationId,
            'Transaction-Id': _params.transactionId,
          },
          _params.headers
        ),
        axiosOptions: {
          signal: _params.signal,
        },
      }),
    };

    return this.createRequest(parameters);
  }
  /*************************
   * accountSettings
   ************************/

  /**
   * Get account settings.
   *
   * This operation retrieves the settings for the specified account ID.
   *
   * @param {Object} params - The parameters to send to the service.
   * @param {string} params.accountId - The ID of the account the settings are for.
   * @param {string} [params.xCorrelationId] - The supplied or generated value of this header is logged for a request
   * and repeated in a response header for the corresponding response. The same value is used for downstream requests
   * and retries of those requests. If a value of this headers is not supplied in a request, the service generates a
   * random (version 4) UUID.
   * @param {string} [params.transactionId] - Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id`
   * header. It is supported for backward compatibility with other IBM platform services that support the
   * `Transaction-Id` header only. If both `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has
   * the precedence over `Transaction-Id`.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.AccountSettings>>}
   */
  public getAccountSettings(
    params: ContextBasedRestrictionsV1.GetAccountSettingsParams
  ): Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.AccountSettings>> {
    const _params = { ...params };
    const _requiredParams = ['accountId'];
    const _validParams = ['accountId', 'xCorrelationId', 'transactionId', 'signal', 'headers'];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const path = {
      'account_id': _params.accountId,
    };

    const sdkHeaders = getSdkHeaders(
      ContextBasedRestrictionsV1.DEFAULT_SERVICE_NAME,
      'v1',
      'getAccountSettings'
    );

    const parameters = {
      options: {
        url: '/v1/account_settings/{account_id}',
        method: 'GET',
        path,
      },
      defaultOptions: extend(true, {}, this.baseOptions, {
        headers: extend(
          true,
          sdkHeaders,
          this.baseOptions.headers,
          {
            'Accept': 'application/json',
            'X-Correlation-Id': _params.xCorrelationId,
            'Transaction-Id': _params.transactionId,
          },
          _params.headers
        ),
        axiosOptions: {
          signal: _params.signal,
        },
      }),
    };

    return this.createRequest(parameters);
  }
  /*************************
   * zoneAssignments
   ************************/

  /**
   * Create a zone assignment.
   *
   * This operation creates a zone assignment for the specified account. Processing is asynchronous; a successful
   * response indicates the assignment has been accepted and queued for processing.
   *
   * @param {Object} [params] - The parameters to send to the service.
   * @param {string} [params.accountId] - The ID of the account that owns the zones being assigned.
   * @param {EnterpriseTarget} [params.target] - The enterprise entity to which the zones are being assigned.
   * @param {ZoneAssignmentZoneSpec[]} [params.zones] - The list of zones to assign.
   * @param {string} [params.xCorrelationId] - The supplied or generated value of this header is logged for a request
   * and repeated in a response header for the corresponding response. The same value is used for downstream requests
   * and retries of those requests. If a value of this headers is not supplied in a request, the service generates a
   * random (version 4) UUID.
   * @param {string} [params.transactionId] - Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id`
   * header. It is supported for backward compatibility with other IBM platform services that support the
   * `Transaction-Id` header only. If both `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has
   * the precedence over `Transaction-Id`.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.ZoneAssignmentBulkOutput>>}
   */
  public createZoneAssignment(
    params?: ContextBasedRestrictionsV1.CreateZoneAssignmentParams
  ): Promise<
    ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.ZoneAssignmentBulkOutput>
  > {
    const _params = { ...params };
    const _requiredParams = [];
    const _validParams = [
      'accountId',
      'target',
      'zones',
      'xCorrelationId',
      'transactionId',
      'signal',
      'headers',
    ];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const body = {
      'account_id': _params.accountId,
      'target': _params.target,
      'zones': _params.zones,
    };

    const sdkHeaders = getSdkHeaders(
      ContextBasedRestrictionsV1.DEFAULT_SERVICE_NAME,
      'v1',
      'createZoneAssignment'
    );

    const parameters = {
      options: {
        url: '/v1/zone_assignments',
        method: 'POST',
        body,
      },
      defaultOptions: extend(true, {}, this.baseOptions, {
        headers: extend(
          true,
          sdkHeaders,
          this.baseOptions.headers,
          {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'X-Correlation-Id': _params.xCorrelationId,
            'Transaction-Id': _params.transactionId,
          },
          _params.headers
        ),
        axiosOptions: {
          signal: _params.signal,
        },
      }),
    };

    return this.createRequest(parameters);
  }

  /**
   * List zone assignments.
   *
   * This operation lists zone assignments in the specified account.
   *
   * @param {Object} params - The parameters to send to the service.
   * @param {string} params.accountId - The ID of the managing account.
   * @param {string} [params.xCorrelationId] - The supplied or generated value of this header is logged for a request
   * and repeated in a response header for the corresponding response. The same value is used for downstream requests
   * and retries of those requests. If a value of this headers is not supplied in a request, the service generates a
   * random (version 4) UUID.
   * @param {string} [params.transactionId] - Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id`
   * header. It is supported for backward compatibility with other IBM platform services that support the
   * `Transaction-Id` header only. If both `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has
   * the precedence over `Transaction-Id`.
   * @param {string} [params.zoneId] - The globally unique ID of the zone.
   * @param {string} [params.targetType] - The type of the target enterprise entity (e.g. `Account`).
   * @param {string} [params.targetId] - The ID of the target enterprise entity.
   * @param {string} [params.status] - The status of the zone assignment.
   * @param {string} [params.sort] - Sorts results by using a valid sort field. To learn more, see
   * [Sorting](https://cloud.ibm.com/docs/api-handbook?topic=api-handbook-sorting).
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.ZoneAssignmentList>>}
   */
  public listZoneAssignments(
    params: ContextBasedRestrictionsV1.ListZoneAssignmentsParams
  ): Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.ZoneAssignmentList>> {
    const _params = { ...params };
    const _requiredParams = ['accountId'];
    const _validParams = [
      'accountId',
      'xCorrelationId',
      'transactionId',
      'zoneId',
      'targetType',
      'targetId',
      'status',
      'sort',
      'signal',
      'headers',
    ];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const query = {
      'account_id': _params.accountId,
      'zone_id': _params.zoneId,
      'target_type': _params.targetType,
      'target_id': _params.targetId,
      'status': _params.status,
      'sort': _params.sort,
    };

    const sdkHeaders = getSdkHeaders(
      ContextBasedRestrictionsV1.DEFAULT_SERVICE_NAME,
      'v1',
      'listZoneAssignments'
    );

    const parameters = {
      options: {
        url: '/v1/zone_assignments',
        method: 'GET',
        qs: query,
      },
      defaultOptions: extend(true, {}, this.baseOptions, {
        headers: extend(
          true,
          sdkHeaders,
          this.baseOptions.headers,
          {
            'Accept': 'application/json',
            'X-Correlation-Id': _params.xCorrelationId,
            'Transaction-Id': _params.transactionId,
          },
          _params.headers
        ),
        axiosOptions: {
          signal: _params.signal,
        },
      }),
    };

    return this.createRequest(parameters);
  }

  /**
   * Get a zone assignment.
   *
   * This operation retrieves the zone assignment identified by the specified zone assignment ID.
   *
   * @param {Object} params - The parameters to send to the service.
   * @param {string} params.zoneAssignmentId - The ID of a zone assignment.
   * @param {string} [params.xCorrelationId] - The supplied or generated value of this header is logged for a request
   * and repeated in a response header for the corresponding response. The same value is used for downstream requests
   * and retries of those requests. If a value of this headers is not supplied in a request, the service generates a
   * random (version 4) UUID.
   * @param {string} [params.transactionId] - Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id`
   * header. It is supported for backward compatibility with other IBM platform services that support the
   * `Transaction-Id` header only. If both `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has
   * the precedence over `Transaction-Id`.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.ZoneAssignment>>}
   */
  public getZoneAssignment(
    params: ContextBasedRestrictionsV1.GetZoneAssignmentParams
  ): Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.ZoneAssignment>> {
    const _params = { ...params };
    const _requiredParams = ['zoneAssignmentId'];
    const _validParams = [
      'zoneAssignmentId',
      'xCorrelationId',
      'transactionId',
      'signal',
      'headers',
    ];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const path = {
      'zone_assignment_id': _params.zoneAssignmentId,
    };

    const sdkHeaders = getSdkHeaders(
      ContextBasedRestrictionsV1.DEFAULT_SERVICE_NAME,
      'v1',
      'getZoneAssignment'
    );

    const parameters = {
      options: {
        url: '/v1/zone_assignments/{zone_assignment_id}',
        method: 'GET',
        path,
      },
      defaultOptions: extend(true, {}, this.baseOptions, {
        headers: extend(
          true,
          sdkHeaders,
          this.baseOptions.headers,
          {
            'Accept': 'application/json',
            'X-Correlation-Id': _params.xCorrelationId,
            'Transaction-Id': _params.transactionId,
          },
          _params.headers
        ),
        axiosOptions: {
          signal: _params.signal,
        },
      }),
    };

    return this.createRequest(parameters);
  }

  /**
   * Update a zone assignment.
   *
   * This operation updates the zone assignment identified by the specified zone assignment ID. The only supported
   * update is retrying a failed assignment by setting the status to `accepted`. Processing is asynchronous; a
   * successful response indicates the assignment has been re-queued for processing. When modifications are made to an
   * enterprise hierarchy, existing assignments are reprocessed to reflect account additions and removals within the
   * scope of the assignment. This processing may trigger an unshare operation in target accounts that are no longer
   * covered by any assignment. If rules in those accounts reference the shared zone, the unshare will fail for that
   * account — causing the overall assignment update to fail — unless `force` is set to `true`. Failures in one target
   * account do not prevent the unshare from proceeding in other target accounts.
   *
   * @param {Object} params - The parameters to send to the service.
   * @param {string} params.zoneAssignmentId - The ID of a zone assignment.
   * @param {string} params.ifMatch - The current revision of the resource being updated. This can be found in the
   * Create/Get/Update resource response ETag header.
   * @param {string} [params.xCorrelationId] - The supplied or generated value of this header is logged for a request
   * and repeated in a response header for the corresponding response. The same value is used for downstream requests
   * and retries of those requests. If a value of this headers is not supplied in a request, the service generates a
   * random (version 4) UUID.
   * @param {string} [params.transactionId] - Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id`
   * header. It is supported for backward compatibility with other IBM platform services that support the
   * `Transaction-Id` header only. If both `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has
   * the precedence over `Transaction-Id`.
   * @param {boolean} [params.force] - If `true`, references to the shared zone are automatically removed from any rules
   * in target accounts that are being unshared as a result of this update — specifically, accounts that have moved
   * outside the assignment's target in the enterprise hierarchy and are not covered by another zone assignment. Without
   * this flag, the unshare will fail for any such account whose rules still reference the zone, causing the overall
   * assignment update to fail. Failures in one target account do not prevent the unshare from proceeding in other
   * target accounts.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.ZoneAssignment>>}
   */
  public patchZoneAssignment(
    params: ContextBasedRestrictionsV1.PatchZoneAssignmentParams
  ): Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.ZoneAssignment>> {
    const _params = { ...params };
    const _requiredParams = ['zoneAssignmentId', 'ifMatch'];
    const _validParams = [
      'zoneAssignmentId',
      'ifMatch',
      'xCorrelationId',
      'transactionId',
      'force',
      'signal',
      'headers',
    ];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const query = {
      'force': _params.force,
    };

    const path = {
      'zone_assignment_id': _params.zoneAssignmentId,
    };

    const sdkHeaders = getSdkHeaders(
      ContextBasedRestrictionsV1.DEFAULT_SERVICE_NAME,
      'v1',
      'patchZoneAssignment'
    );

    const parameters = {
      options: {
        url: '/v1/zone_assignments/{zone_assignment_id}',
        method: 'PATCH',
        qs: query,
        path,
      },
      defaultOptions: extend(true, {}, this.baseOptions, {
        headers: extend(
          true,
          sdkHeaders,
          this.baseOptions.headers,
          {
            'Accept': 'application/json',
            'If-Match': _params.ifMatch,
            'X-Correlation-Id': _params.xCorrelationId,
            'Transaction-Id': _params.transactionId,
          },
          _params.headers
        ),
        axiosOptions: {
          signal: _params.signal,
        },
      }),
    };

    return this.createRequest(parameters);
  }

  /**
   * Delete a zone assignment.
   *
   * This operation deletes the zone assignment identified by the specified zone assignment ID. Processing is
   * asynchronous; a successful response indicates the deletion has been accepted and queued for processing. Depending
   * on the remaining zone assignments for the shared zone, deleting an assignment may trigger an unshare operation in
   * target accounts that are no longer covered by any assignment. If rules in those accounts reference the shared zone,
   * the unshare will fail for that account — causing the overall assignment deletion to fail — unless `force` is set to
   * `true`. Failures in one target account do not prevent the unshare from proceeding in other target accounts.
   *
   * @param {Object} params - The parameters to send to the service.
   * @param {string} params.zoneAssignmentId - The ID of a zone assignment.
   * @param {string} [params.xCorrelationId] - The supplied or generated value of this header is logged for a request
   * and repeated in a response header for the corresponding response. The same value is used for downstream requests
   * and retries of those requests. If a value of this headers is not supplied in a request, the service generates a
   * random (version 4) UUID.
   * @param {string} [params.transactionId] - Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id`
   * header. It is supported for backward compatibility with other IBM platform services that support the
   * `Transaction-Id` header only. If both `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has
   * the precedence over `Transaction-Id`.
   * @param {boolean} [params.force] - If `true`, references to the shared zone are automatically removed from any rules
   * in target accounts that are being unshared as a result of this deletion — specifically, accounts that are not
   * covered by another zone assignment. Without this flag, the unshare will fail for any such account whose rules still
   * reference the zone, causing the overall assignment deletion to fail. Failures in one target account do not prevent
   * the unshare from proceeding in other target accounts.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.EmptyObject>>}
   */
  public deleteZoneAssignment(
    params: ContextBasedRestrictionsV1.DeleteZoneAssignmentParams
  ): Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.EmptyObject>> {
    const _params = { ...params };
    const _requiredParams = ['zoneAssignmentId'];
    const _validParams = [
      'zoneAssignmentId',
      'xCorrelationId',
      'transactionId',
      'force',
      'signal',
      'headers',
    ];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const query = {
      'force': _params.force,
    };

    const path = {
      'zone_assignment_id': _params.zoneAssignmentId,
    };

    const sdkHeaders = getSdkHeaders(
      ContextBasedRestrictionsV1.DEFAULT_SERVICE_NAME,
      'v1',
      'deleteZoneAssignment'
    );

    const parameters = {
      options: {
        url: '/v1/zone_assignments/{zone_assignment_id}',
        method: 'DELETE',
        qs: query,
        path,
      },
      defaultOptions: extend(true, {}, this.baseOptions, {
        headers: extend(
          true,
          sdkHeaders,
          this.baseOptions.headers,
          {
            'X-Correlation-Id': _params.xCorrelationId,
            'Transaction-Id': _params.transactionId,
          },
          _params.headers
        ),
        axiosOptions: {
          signal: _params.signal,
        },
      }),
    };

    return this.createRequest(parameters);
  }
  /*************************
   * operations
   ************************/

  /**
   * List available service operations.
   *
   * This operation lists all available service operations.
   *
   * @param {Object} [params] - The parameters to send to the service.
   * @param {string} [params.xCorrelationId] - The supplied or generated value of this header is logged for a request
   * and repeated in a response header for the corresponding response. The same value is used for downstream requests
   * and retries of those requests. If a value of this headers is not supplied in a request, the service generates a
   * random (version 4) UUID.
   * @param {string} [params.transactionId] - Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id`
   * header. It is supported for backward compatibility with other IBM platform services that support the
   * `Transaction-Id` header only. If both `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has
   * the precedence over `Transaction-Id`.
   * @param {string} [params.serviceName] - The name of the service.
   * @param {string} [params.serviceGroupId] - The id of the service group.
   * @param {string} [params.resourceType] - The type of resource.
   * @param {OutgoingHttpHeaders} [params.headers] - Custom request headers
   * @returns {Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.OperationsList>>}
   */
  public listAvailableServiceOperations(
    params?: ContextBasedRestrictionsV1.ListAvailableServiceOperationsParams
  ): Promise<ContextBasedRestrictionsV1.Response<ContextBasedRestrictionsV1.OperationsList>> {
    const _params = { ...params };
    const _requiredParams = [];
    const _validParams = [
      'xCorrelationId',
      'transactionId',
      'serviceName',
      'serviceGroupId',
      'resourceType',
      'signal',
      'headers',
    ];
    const _validationErrors = validateParams(_params, _requiredParams, _validParams);
    if (_validationErrors) {
      return Promise.reject(_validationErrors);
    }

    const query = {
      'service_name': _params.serviceName,
      'service_group_id': _params.serviceGroupId,
      'resource_type': _params.resourceType,
    };

    const sdkHeaders = getSdkHeaders(
      ContextBasedRestrictionsV1.DEFAULT_SERVICE_NAME,
      'v1',
      'listAvailableServiceOperations'
    );

    const parameters = {
      options: {
        url: '/v1/operations',
        method: 'GET',
        qs: query,
      },
      defaultOptions: extend(true, {}, this.baseOptions, {
        headers: extend(
          true,
          sdkHeaders,
          this.baseOptions.headers,
          {
            'Accept': 'application/json',
            'X-Correlation-Id': _params.xCorrelationId,
            'Transaction-Id': _params.transactionId,
          },
          _params.headers
        ),
        axiosOptions: {
          signal: _params.signal,
        },
      }),
    };

    return this.createRequest(parameters);
  }
}

/*************************
 * interfaces
 ************************/

namespace ContextBasedRestrictionsV1 {
  /** An operation response. */
  export interface Response<T = any> {
    result: T;
    status: number;
    statusText: string;
    headers: IncomingHttpHeaders;
  }

  /** The callback for a service request. */
  export type Callback<T> = (error: any, response?: Response<T>) => void;

  /** The body of a service request that returns no response data. */
  export interface EmptyObject {}

  /** A standard JS object, defined to avoid the limitations of `Object` and `object` */
  export interface JsonObject {
    [key: string]: any;
  }

  /*************************
   * request interfaces
   ************************/

  interface DefaultParams {
    headers?: OutgoingHttpHeaders;
    signal?: AbortSignal;
  }

  /** Parameters for the `createZone` operation. */
  export interface CreateZoneParams extends DefaultParams {
    /** The name of the zone. */
    name?: string;
    /** The id of the account owning this zone. */
    accountId?: string;
    /** The list of addresses in the zone. */
    addresses?: Address[];
    /** The description of the zone. */
    description?: string;
    /** The list of excluded addresses in the zone. Only addresses of type `ipAddress`, `ipRange`, and `subnet` can
     *  be excluded.
     */
    excluded?: Address[];
    /** The supplied or generated value of this header is logged for a request and repeated in a response header for
     *  the corresponding response. The same value is used for downstream requests and retries of those requests. If a
     *  value of this headers is not supplied in a request, the service generates a random (version 4) UUID.
     */
    xCorrelationId?: string;
    /** Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id` header. It is supported for
     *  backward compatibility with other IBM platform services that support the `Transaction-Id` header only. If both
     *  `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has the precedence over
     *  `Transaction-Id`.
     */
    transactionId?: string;
  }

  /** Parameters for the `listZones` operation. */
  export interface ListZonesParams extends DefaultParams {
    /** The ID of the managing account. */
    accountId: string;
    /** The supplied or generated value of this header is logged for a request and repeated in a response header for
     *  the corresponding response. The same value is used for downstream requests and retries of those requests. If a
     *  value of this headers is not supplied in a request, the service generates a random (version 4) UUID.
     */
    xCorrelationId?: string;
    /** Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id` header. It is supported for
     *  backward compatibility with other IBM platform services that support the `Transaction-Id` header only. If both
     *  `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has the precedence over
     *  `Transaction-Id`.
     */
    transactionId?: string;
    /** The name of the zone. */
    name?: string;
    /** Sorts results by using a valid sort field. To learn more, see
     *  [Sorting](https://cloud.ibm.com/docs/api-handbook?topic=api-handbook-sorting).
     */
    sort?: string;
    /** The number of resources to return. To learn more, see
     *  [Pagination](https://cloud.ibm.com/docs/api-handbook?topic=api-handbook-pagination).
     */
    limit?: number;
    /** The page token query parameter which determine which zone to start the page on or after. To learn more, see
     *  [Pagination](https://cloud.ibm.com/docs/api-handbook?topic=api-handbook-pagination).
     */
    start?: string;
    /** The zone listing view:
     *    * `summary` - Returns summary zone definitions with address previews. This is the default.
     *    * `full` - Returns full zone definitions with all addresses. Requires the `limit` query parameter.
     */
    view?: ListZonesConstants.View | string;
    /** Filter zones by their sharing status relative to the requesting account. If omitted, all zones accessible to
     *  the account are returned (both local and received).
     *    * `local` - Returns only zones owned by this account
     *    * `local_shared` - Returns only zones owned by this account that are shared with at least one other account
     *    * `local_not_shared` - Returns only zones owned by this account that are not shared with any other account
     *    * `received` - Returns only zones that another account has shared with this account.
     */
    sharing?: ListZonesConstants.Sharing | string;
  }

  /** Constants for the `listZones` operation. */
  export namespace ListZonesConstants {
    /** The zone listing view: * `summary` - Returns summary zone definitions with address previews. This is the default. * `full` - Returns full zone definitions with all addresses. Requires the `limit` query parameter. */
    export enum View {
      SUMMARY = 'summary',
      FULL = 'full',
    }
    /** Filter zones by their sharing status relative to the requesting account. If omitted, all zones accessible to the account are returned (both local and received). * `local` - Returns only zones owned by this account * `local_shared` - Returns only zones owned by this account that are shared with at least one other account * `local_not_shared` - Returns only zones owned by this account that are not shared with any other account * `received` - Returns only zones that another account has shared with this account. */
    export enum Sharing {
      LOCAL = 'local',
      LOCAL_SHARED = 'local_shared',
      LOCAL_NOT_SHARED = 'local_not_shared',
      RECEIVED = 'received',
    }
  }

  /** Parameters for the `getZone` operation. */
  export interface GetZoneParams extends DefaultParams {
    /** The ID of a zone. */
    zoneId: string;
    /** The supplied or generated value of this header is logged for a request and repeated in a response header for
     *  the corresponding response. The same value is used for downstream requests and retries of those requests. If a
     *  value of this headers is not supplied in a request, the service generates a random (version 4) UUID.
     */
    xCorrelationId?: string;
    /** Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id` header. It is supported for
     *  backward compatibility with other IBM platform services that support the `Transaction-Id` header only. If both
     *  `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has the precedence over
     *  `Transaction-Id`.
     */
    transactionId?: string;
  }

  /** Parameters for the `replaceZone` operation. */
  export interface ReplaceZoneParams extends DefaultParams {
    /** The ID of a zone. */
    zoneId: string;
    /** The current revision of the resource being updated. This can be found in the Create/Get/Update resource
     *  response ETag header.
     */
    ifMatch: string;
    /** The name of the zone. */
    name?: string;
    /** The id of the account owning this zone. */
    accountId?: string;
    /** The list of addresses in the zone. */
    addresses?: Address[];
    /** The description of the zone. */
    description?: string;
    /** The list of excluded addresses in the zone. Only addresses of type `ipAddress`, `ipRange`, and `subnet` can
     *  be excluded.
     */
    excluded?: Address[];
    /** The supplied or generated value of this header is logged for a request and repeated in a response header for
     *  the corresponding response. The same value is used for downstream requests and retries of those requests. If a
     *  value of this headers is not supplied in a request, the service generates a random (version 4) UUID.
     */
    xCorrelationId?: string;
    /** Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id` header. It is supported for
     *  backward compatibility with other IBM platform services that support the `Transaction-Id` header only. If both
     *  `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has the precedence over
     *  `Transaction-Id`.
     */
    transactionId?: string;
  }

  /** Parameters for the `deleteZone` operation. */
  export interface DeleteZoneParams extends DefaultParams {
    /** The ID of a zone. */
    zoneId: string;
    /** The supplied or generated value of this header is logged for a request and repeated in a response header for
     *  the corresponding response. The same value is used for downstream requests and retries of those requests. If a
     *  value of this headers is not supplied in a request, the service generates a random (version 4) UUID.
     */
    xCorrelationId?: string;
    /** Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id` header. It is supported for
     *  backward compatibility with other IBM platform services that support the `Transaction-Id` header only. If both
     *  `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has the precedence over
     *  `Transaction-Id`.
     */
    transactionId?: string;
  }

  /** Parameters for the `listAvailableServicerefTargets` operation. */
  export interface ListAvailableServicerefTargetsParams extends DefaultParams {
    /** The supplied or generated value of this header is logged for a request and repeated in a response header for
     *  the corresponding response. The same value is used for downstream requests and retries of those requests. If a
     *  value of this headers is not supplied in a request, the service generates a random (version 4) UUID.
     */
    xCorrelationId?: string;
    /** Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id` header. It is supported for
     *  backward compatibility with other IBM platform services that support the `Transaction-Id` header only. If both
     *  `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has the precedence over
     *  `Transaction-Id`.
     */
    transactionId?: string;
    /** Specifies the types of services to retrieve. */
    type?: ListAvailableServicerefTargetsConstants.Type | string;
  }

  /** Constants for the `listAvailableServicerefTargets` operation. */
  export namespace ListAvailableServicerefTargetsConstants {
    /** Specifies the types of services to retrieve. */
    export enum Type {
      ALL = 'all',
      PLATFORM_SERVICE = 'platform_service',
    }
  }

  /** Parameters for the `getServicerefTarget` operation. */
  export interface GetServicerefTargetParams extends DefaultParams {
    /** The name of a service. */
    serviceName: string;
    /** The supplied or generated value of this header is logged for a request and repeated in a response header for
     *  the corresponding response. The same value is used for downstream requests and retries of those requests. If a
     *  value of this headers is not supplied in a request, the service generates a random (version 4) UUID.
     */
    xCorrelationId?: string;
    /** Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id` header. It is supported for
     *  backward compatibility with other IBM platform services that support the `Transaction-Id` header only. If both
     *  `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has the precedence over
     *  `Transaction-Id`.
     */
    transactionId?: string;
  }

  /** Parameters for the `createRule` operation. */
  export interface CreateRuleParams extends DefaultParams {
    /** The contexts this rule applies to. */
    contexts?: RuleContext[];
    /** The resources this rule apply to. */
    resources?: Resource[];
    /** The description of the rule. */
    description?: string;
    /** The operations this rule applies to. */
    operations?: NewRuleOperations;
    /** The rule enforcement mode:
     *   * `enabled` - The restrictions are enforced and reported. This is the default.
     *   * `disabled` - The restrictions are disabled. Nothing is enforced or reported.
     *   * `report` - The restrictions are evaluated and reported, but not enforced.
     */
    enforcementMode?: CreateRuleConstants.EnforcementMode | string;
    /** The supplied or generated value of this header is logged for a request and repeated in a response header for
     *  the corresponding response. The same value is used for downstream requests and retries of those requests. If a
     *  value of this headers is not supplied in a request, the service generates a random (version 4) UUID.
     */
    xCorrelationId?: string;
    /** Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id` header. It is supported for
     *  backward compatibility with other IBM platform services that support the `Transaction-Id` header only. If both
     *  `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has the precedence over
     *  `Transaction-Id`.
     */
    transactionId?: string;
  }

  /** Constants for the `createRule` operation. */
  export namespace CreateRuleConstants {
    /** The rule enforcement mode: * `enabled` - The restrictions are enforced and reported. This is the default. * `disabled` - The restrictions are disabled. Nothing is enforced or reported. * `report` - The restrictions are evaluated and reported, but not enforced. */
    export enum EnforcementMode {
      ENABLED = 'enabled',
      DISABLED = 'disabled',
      REPORT = 'report',
    }
  }

  /** Parameters for the `listRules` operation. */
  export interface ListRulesParams extends DefaultParams {
    /** The ID of the managing account. */
    accountId: string;
    /** The supplied or generated value of this header is logged for a request and repeated in a response header for
     *  the corresponding response. The same value is used for downstream requests and retries of those requests. If a
     *  value of this headers is not supplied in a request, the service generates a random (version 4) UUID.
     */
    xCorrelationId?: string;
    /** Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id` header. It is supported for
     *  backward compatibility with other IBM platform services that support the `Transaction-Id` header only. If both
     *  `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has the precedence over
     *  `Transaction-Id`.
     */
    transactionId?: string;
    /** The `region` resource attribute. */
    region?: string;
    /** The `resource` resource attribute. */
    resource?: string;
    /** The `resourceType` resource attribute. */
    resourceType?: string;
    /** The `serviceInstance` resource attribute. */
    serviceInstance?: string;
    /** The `serviceName` resource attribute. */
    serviceName?: string;
    /** The rule's `serviceType` resource attribute. */
    serviceType?: string;
    /** The rule's `service_group_id` resource attribute. */
    serviceGroupId?: string;
    /** The globally unique ID of the zone. */
    zoneId?: string;
    /** Sorts results by using a valid sort field. To learn more, see
     *  [Sorting](https://cloud.ibm.com/docs/api-handbook?topic=api-handbook-sorting).
     */
    sort?: string;
    /** The rule's `enforcement_mode` attribute. */
    enforcementMode?: ListRulesConstants.EnforcementMode | string;
  }

  /** Constants for the `listRules` operation. */
  export namespace ListRulesConstants {
    /** The rule's `enforcement_mode` attribute. */
    export enum EnforcementMode {
      ENABLED = 'enabled',
      DISABLED = 'disabled',
      REPORT = 'report',
    }
  }

  /** Parameters for the `getRule` operation. */
  export interface GetRuleParams extends DefaultParams {
    /** The ID of a rule. */
    ruleId: string;
    /** The supplied or generated value of this header is logged for a request and repeated in a response header for
     *  the corresponding response. The same value is used for downstream requests and retries of those requests. If a
     *  value of this headers is not supplied in a request, the service generates a random (version 4) UUID.
     */
    xCorrelationId?: string;
    /** Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id` header. It is supported for
     *  backward compatibility with other IBM platform services that support the `Transaction-Id` header only. If both
     *  `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has the precedence over
     *  `Transaction-Id`.
     */
    transactionId?: string;
  }

  /** Parameters for the `replaceRule` operation. */
  export interface ReplaceRuleParams extends DefaultParams {
    /** The ID of a rule. */
    ruleId: string;
    /** The current revision of the resource being updated. This can be found in the Create/Get/Update resource
     *  response ETag header.
     */
    ifMatch: string;
    /** The contexts this rule applies to. */
    contexts?: RuleContext[];
    /** The resources this rule apply to. */
    resources?: Resource[];
    /** The description of the rule. */
    description?: string;
    /** The operations this rule applies to. */
    operations?: NewRuleOperations;
    /** The rule enforcement mode:
     *   * `enabled` - The restrictions are enforced and reported. This is the default.
     *   * `disabled` - The restrictions are disabled. Nothing is enforced or reported.
     *   * `report` - The restrictions are evaluated and reported, but not enforced.
     */
    enforcementMode?: ReplaceRuleConstants.EnforcementMode | string;
    /** The supplied or generated value of this header is logged for a request and repeated in a response header for
     *  the corresponding response. The same value is used for downstream requests and retries of those requests. If a
     *  value of this headers is not supplied in a request, the service generates a random (version 4) UUID.
     */
    xCorrelationId?: string;
    /** Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id` header. It is supported for
     *  backward compatibility with other IBM platform services that support the `Transaction-Id` header only. If both
     *  `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has the precedence over
     *  `Transaction-Id`.
     */
    transactionId?: string;
  }

  /** Constants for the `replaceRule` operation. */
  export namespace ReplaceRuleConstants {
    /** The rule enforcement mode: * `enabled` - The restrictions are enforced and reported. This is the default. * `disabled` - The restrictions are disabled. Nothing is enforced or reported. * `report` - The restrictions are evaluated and reported, but not enforced. */
    export enum EnforcementMode {
      ENABLED = 'enabled',
      DISABLED = 'disabled',
      REPORT = 'report',
    }
  }

  /** Parameters for the `deleteRule` operation. */
  export interface DeleteRuleParams extends DefaultParams {
    /** The ID of a rule. */
    ruleId: string;
    /** The supplied or generated value of this header is logged for a request and repeated in a response header for
     *  the corresponding response. The same value is used for downstream requests and retries of those requests. If a
     *  value of this headers is not supplied in a request, the service generates a random (version 4) UUID.
     */
    xCorrelationId?: string;
    /** Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id` header. It is supported for
     *  backward compatibility with other IBM platform services that support the `Transaction-Id` header only. If both
     *  `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has the precedence over
     *  `Transaction-Id`.
     */
    transactionId?: string;
  }

  /** Parameters for the `getAccountSettings` operation. */
  export interface GetAccountSettingsParams extends DefaultParams {
    /** The ID of the account the settings are for. */
    accountId: string;
    /** The supplied or generated value of this header is logged for a request and repeated in a response header for
     *  the corresponding response. The same value is used for downstream requests and retries of those requests. If a
     *  value of this headers is not supplied in a request, the service generates a random (version 4) UUID.
     */
    xCorrelationId?: string;
    /** Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id` header. It is supported for
     *  backward compatibility with other IBM platform services that support the `Transaction-Id` header only. If both
     *  `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has the precedence over
     *  `Transaction-Id`.
     */
    transactionId?: string;
  }

  /** Parameters for the `createZoneAssignment` operation. */
  export interface CreateZoneAssignmentParams extends DefaultParams {
    /** The ID of the account that owns the zones being assigned. */
    accountId?: string;
    /** The enterprise entity to which the zones are being assigned. */
    target?: EnterpriseTarget;
    /** The list of zones to assign. */
    zones?: ZoneAssignmentZoneSpec[];
    /** The supplied or generated value of this header is logged for a request and repeated in a response header for
     *  the corresponding response. The same value is used for downstream requests and retries of those requests. If a
     *  value of this headers is not supplied in a request, the service generates a random (version 4) UUID.
     */
    xCorrelationId?: string;
    /** Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id` header. It is supported for
     *  backward compatibility with other IBM platform services that support the `Transaction-Id` header only. If both
     *  `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has the precedence over
     *  `Transaction-Id`.
     */
    transactionId?: string;
  }

  /** Parameters for the `listZoneAssignments` operation. */
  export interface ListZoneAssignmentsParams extends DefaultParams {
    /** The ID of the managing account. */
    accountId: string;
    /** The supplied or generated value of this header is logged for a request and repeated in a response header for
     *  the corresponding response. The same value is used for downstream requests and retries of those requests. If a
     *  value of this headers is not supplied in a request, the service generates a random (version 4) UUID.
     */
    xCorrelationId?: string;
    /** Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id` header. It is supported for
     *  backward compatibility with other IBM platform services that support the `Transaction-Id` header only. If both
     *  `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has the precedence over
     *  `Transaction-Id`.
     */
    transactionId?: string;
    /** The globally unique ID of the zone. */
    zoneId?: string;
    /** The type of the target enterprise entity (e.g. `Account`). */
    targetType?: ListZoneAssignmentsConstants.TargetType | string;
    /** The ID of the target enterprise entity. */
    targetId?: string;
    /** The status of the zone assignment. */
    status?: ListZoneAssignmentsConstants.Status | string;
    /** Sorts results by using a valid sort field. To learn more, see
     *  [Sorting](https://cloud.ibm.com/docs/api-handbook?topic=api-handbook-sorting).
     */
    sort?: string;
  }

  /** Constants for the `listZoneAssignments` operation. */
  export namespace ListZoneAssignmentsConstants {
    /** The type of the target enterprise entity (e.g. `Account`). */
    export enum TargetType {
      ACCOUNT = 'Account',
      ACCOUNTGROUP = 'AccountGroup',
      ENTERPRISE = 'Enterprise',
    }
    /** The status of the zone assignment. */
    export enum Status {
      ACCEPTED = 'accepted',
      IN_PROGRESS = 'in_progress',
      SUCCEEDED = 'succeeded',
      FAILURE = 'failure',
      SUPERSEDED = 'superseded',
    }
  }

  /** Parameters for the `getZoneAssignment` operation. */
  export interface GetZoneAssignmentParams extends DefaultParams {
    /** The ID of a zone assignment. */
    zoneAssignmentId: string;
    /** The supplied or generated value of this header is logged for a request and repeated in a response header for
     *  the corresponding response. The same value is used for downstream requests and retries of those requests. If a
     *  value of this headers is not supplied in a request, the service generates a random (version 4) UUID.
     */
    xCorrelationId?: string;
    /** Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id` header. It is supported for
     *  backward compatibility with other IBM platform services that support the `Transaction-Id` header only. If both
     *  `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has the precedence over
     *  `Transaction-Id`.
     */
    transactionId?: string;
  }

  /** Parameters for the `patchZoneAssignment` operation. */
  export interface PatchZoneAssignmentParams extends DefaultParams {
    /** The ID of a zone assignment. */
    zoneAssignmentId: string;
    /** The current revision of the resource being updated. This can be found in the Create/Get/Update resource
     *  response ETag header.
     */
    ifMatch: string;
    /** The supplied or generated value of this header is logged for a request and repeated in a response header for
     *  the corresponding response. The same value is used for downstream requests and retries of those requests. If a
     *  value of this headers is not supplied in a request, the service generates a random (version 4) UUID.
     */
    xCorrelationId?: string;
    /** Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id` header. It is supported for
     *  backward compatibility with other IBM platform services that support the `Transaction-Id` header only. If both
     *  `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has the precedence over
     *  `Transaction-Id`.
     */
    transactionId?: string;
    /** If `true`, references to the shared zone are automatically removed from any rules in target accounts that
     *  are being unshared as a result of this update — specifically, accounts that have moved outside the assignment's
     *  target in the enterprise hierarchy and are not covered by another zone assignment. Without this flag, the
     *  unshare will fail for any such account whose rules still reference the zone, causing the overall assignment
     *  update to fail. Failures in one target account do not prevent the unshare from proceeding in other target
     *  accounts.
     */
    force?: boolean;
  }

  /** Parameters for the `deleteZoneAssignment` operation. */
  export interface DeleteZoneAssignmentParams extends DefaultParams {
    /** The ID of a zone assignment. */
    zoneAssignmentId: string;
    /** The supplied or generated value of this header is logged for a request and repeated in a response header for
     *  the corresponding response. The same value is used for downstream requests and retries of those requests. If a
     *  value of this headers is not supplied in a request, the service generates a random (version 4) UUID.
     */
    xCorrelationId?: string;
    /** Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id` header. It is supported for
     *  backward compatibility with other IBM platform services that support the `Transaction-Id` header only. If both
     *  `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has the precedence over
     *  `Transaction-Id`.
     */
    transactionId?: string;
    /** If `true`, references to the shared zone are automatically removed from any rules in target accounts that
     *  are being unshared as a result of this deletion — specifically, accounts that are not covered by another zone
     *  assignment. Without this flag, the unshare will fail for any such account whose rules still reference the zone,
     *  causing the overall assignment deletion to fail. Failures in one target account do not prevent the unshare from
     *  proceeding in other target accounts.
     */
    force?: boolean;
  }

  /** Parameters for the `listAvailableServiceOperations` operation. */
  export interface ListAvailableServiceOperationsParams extends DefaultParams {
    /** The supplied or generated value of this header is logged for a request and repeated in a response header for
     *  the corresponding response. The same value is used for downstream requests and retries of those requests. If a
     *  value of this headers is not supplied in a request, the service generates a random (version 4) UUID.
     */
    xCorrelationId?: string;
    /** Deprecated: The `Transaction-Id` header behaves as the `X-Correlation-Id` header. It is supported for
     *  backward compatibility with other IBM platform services that support the `Transaction-Id` header only. If both
     *  `X-Correlation-Id` and `Transaction-Id` are provided, `X-Correlation-Id` has the precedence over
     *  `Transaction-Id`.
     */
    transactionId?: string;
    /** The name of the service. */
    serviceName?: string;
    /** The id of the service group. */
    serviceGroupId?: string;
    /** The type of resource. */
    resourceType?: string;
  }

  /*************************
   * model interfaces
   ************************/

  /**
   * Service API Type details.
   */
  export interface APIType {
    /** The id of the API type. */
    api_type_id: string;
    /** The displayed name of the API type. */
    display_name: string;
    /** The description of the API type. */
    description: string;
    /** The type of the API type. */
    type: string;
    /** The actions available for the API type. */
    actions: Action[];
    /** The enforcement modes supported by the API type. */
    enforcement_modes?: string[];
  }

  /**
   * An output account settings.
   */
  export interface AccountSettings {
    /** The globally unique ID of the account settings. */
    id: string;
    /** The account settings CRN. */
    crn: string;
    /** the max number of rules allowed for the account. */
    rule_count_limit: number;
    /** the max number of zones allowed for the account. */
    zone_count_limit: number;
    /** the max number of rules with tags allowed for the account. */
    tags_rule_count_limit: number;
    /** the current number of rules used by the account. */
    current_rule_count: number;
    /** the current number of zones used by the account. */
    current_zone_count: number;
    /** the current number of rules with tags used by the account. */
    current_tags_rule_count: number;
    /** The href link to the resource. */
    href: string;
    /** The time the resource was created. */
    created_at?: string;
    /** IAM ID of the user or service which created the resource. */
    created_by_id?: string;
    /** The last time the resource was modified. */
    last_modified_at?: string;
    /** IAM ID of the user or service which modified the resource. */
    last_modified_by_id?: string;
  }

  /**
   * Service API Type actions.
   */
  export interface Action {
    /** The id of the action. */
    action_id: string;
    /** The description of the action. */
    description: string;
  }

  /**
   * A zone address.
   */
  export interface Address {
    /** The type of address. */
    type?: Address.Constants.Type | string;
  }
  export namespace Address {
    export namespace Constants {
      /** The type of address. */
      export enum Type {
        IPADDRESS = 'ipAddress',
        IPRANGE = 'ipRange',
        SUBNET = 'subnet',
        VPC = 'vpc',
        SERVICEREF = 'serviceRef',
        INSTANCE = 'instance',
      }
    }
  }

  /**
   * The result of applying a zone assignment to a target entity.
   */
  export interface EnterpriseResource {
    /** The identifier of the resource that was created as a result of the assignment. */
    resource_created?: EnterpriseResourceID;
    /** The error that occurred when applying the assignment to this target, if any. */
    error_message?: ErrorContainer;
  }

  /**
   * An identifier for a created enterprise resource.
   */
  export interface EnterpriseResourceID {
    /** The ID of the created resource. */
    id: string;
  }

  /**
   * An enterprise entity target (e.g. an account within an enterprise).
   */
  export interface EnterpriseTarget {
    /** The type of the enterprise target. */
    type: EnterpriseTarget.Constants.Type | string;
    /** The ID of the enterprise target entity. */
    id: string;
  }
  export namespace EnterpriseTarget {
    export namespace Constants {
      /** The type of the enterprise target. */
      export enum Type {
        ACCOUNT = 'Account',
        ACCOUNTGROUP = 'AccountGroup',
        ENTERPRISE = 'Enterprise',
      }
    }
  }

  /**
   * Error details to return for failed operations.
   */
  export interface Error {
    /** A code that is used to identify the problem that caused the error. */
    code: string;
    /** An extended description that describes the solution to the problem. */
    message: string;
    /** The publicly-accessible URL where information about the error can be read in a web browser. */
    more_info?: string;
    /** The error target. */
    target?: ErrorTarget;
    /** The underlying cause of the error. */
    cause?: string;
  }

  /**
   * Container of error details to return for failed operations.
   */
  export interface ErrorContainer {
    /** An array with at least one error. */
    errors: Error[];
    /** A lowercase UUID uniquely identifying the request. */
    trace: string;
    /** The HTTP status code used for the response. */
    status_code: number;
  }

  /**
   * The error target.
   */
  export interface ErrorTarget {
    /** The error target type. */
    type: ErrorTarget.Constants.Type | string;
    /** The error target name. */
    name: string;
    /** The error target value. */
    value?: string;
  }
  export namespace ErrorTarget {
    export namespace Constants {
      /** The error target type. */
      export enum Type {
        FIELD = 'field',
        PARAMETER = 'parameter',
        HEADER = 'header',
      }
    }
  }

  /**
   * The operations this rule applies to.
   */
  export interface NewRuleOperations {
    /** The API types this rule applies to. */
    api_types: NewRuleOperationsApiTypesItem[];
  }

  /**
   * NewRuleOperationsApiTypesItem.
   */
  export interface NewRuleOperationsApiTypesItem {
    api_type_id: string;
    display_name?: string;
    description?: string;
  }

  /**
   * The response object of the `list_available_service_operations` operation.
   */
  export interface OperationsList {
    /** The returned API types. */
    api_types: APIType[];
  }

  /**
   * An rule resource.
   */
  export interface Resource {
    /** The resource attributes. */
    attributes: ResourceAttribute[];
    /** The optional resource tags. */
    tags?: ResourceTagAttribute[];
  }

  /**
   * A rule resource attribute.
   */
  export interface ResourceAttribute {
    /** The attribute name. */
    name: string;
    /** The attribute value. */
    value: string;
    /** The attribute operator. */
    operator?: string;
  }

  /**
   * A rule resource tag attribute.
   */
  export interface ResourceTagAttribute {
    /** The tag attribute name. */
    name: string;
    /** The tag attribute value. */
    value: string;
    /** The attribute operator. */
    operator?: string;
  }

  /**
   * An output rule.
   */
  export interface Rule {
    /** The globally unique ID of the rule. */
    id: string;
    /** The rule CRN. */
    crn: string;
    /** The description of the rule. */
    description: string;
    /** The contexts this rule applies to. */
    contexts: RuleContext[];
    /** The resources this rule apply to. */
    resources: Resource[];
    /** The operations this rule applies to. */
    operations?: NewRuleOperations;
    /** The rule enforcement mode:
     *   * `enabled` - The restrictions are enforced and reported. This is the default.
     *   * `disabled` - The restrictions are disabled. Nothing is enforced or reported.
     *   * `report` - The restrictions are evaluated and reported, but not enforced.
     */
    enforcement_mode?: Rule.Constants.EnforcementMode | string;
    /** The href link to the resource. */
    href: string;
    /** The time the resource was created. */
    created_at: string;
    /** IAM ID of the user or service which created the resource. */
    created_by_id: string;
    /** The last time the resource was modified. */
    last_modified_at: string;
    /** IAM ID of the user or service which modified the resource. */
    last_modified_by_id: string;
  }
  export namespace Rule {
    export namespace Constants {
      /** The rule enforcement mode: * `enabled` - The restrictions are enforced and reported. This is the default. * `disabled` - The restrictions are disabled. Nothing is enforced or reported. * `report` - The restrictions are evaluated and reported, but not enforced. */
      export enum EnforcementMode {
        ENABLED = 'enabled',
        DISABLED = 'disabled',
        REPORT = 'report',
      }
    }
  }

  /**
   * A rule context.
   */
  export interface RuleContext {
    /** The attributes. */
    attributes: RuleContextAttribute[];
  }

  /**
   * An rule context attribute.
   */
  export interface RuleContextAttribute {
    /** The attribute name. */
    name: string;
    /** The attribute value. */
    value: string;
  }

  /**
   * The response object of the ListRules operation.
   */
  export interface RuleList {
    /** The number of returned results. */
    count: number;
    /** The returned rules. */
    rules: Rule[];
  }

  /**
   * Summary information about a service reference target.
   */
  export interface ServiceRefTarget {
    /** The name of the service. */
    service_name: string;
    /** The type of the service. */
    service_type?: string;
    /** The locations the service is available. */
    locations?: ServiceRefTargetLocationsItem[];
    /** The display name of the service. */
    display_name?: string;
  }

  /**
   * A list of service reference targets.
   */
  export interface ServiceRefTargetList {
    /** The number of returned results. */
    count: number;
    /** The list of service reference targets. */
    targets: ServiceRefTarget[];
  }

  /**
   * ServiceRefTargetLocationsItem.
   */
  export interface ServiceRefTargetLocationsItem {
    /** The location display name. */
    display_name?: string;
    /** The location kind. */
    kind?: string;
    /** The location name. */
    name: string;
  }

  /**
   * A service reference value.
   */
  export interface ServiceRefValue {
    /** The id of the account owning the service. */
    account_id: string;
    /** The service type. */
    service_type?: string;
    /** The service name. */
    service_name?: string;
    /** The service instance. */
    service_instance?: string;
    /** The location. */
    location?: string;
  }

  /**
   * An output zone.
   */
  export interface Zone {
    /** The globally unique ID of the zone. */
    id: string;
    /** The zone CRN. */
    crn: string;
    /** The number of addresses in the zone. */
    address_count: number;
    /** The number of excluded addresses in the zone. */
    excluded_count: number;
    /** The name of the zone. */
    name: string;
    /** The id of the account owning this zone. */
    account_id: string;
    /** The description of the zone. */
    description: string;
    /** The list of addresses in the zone. */
    addresses: Address[];
    /** The list of excluded addresses in the zone. Only addresses of type `ipAddress`, `ipRange`, and `subnet` can
     *  be excluded.
     */
    excluded: Address[];
    /** The href link to the resource. */
    href: string;
    /** The time the resource was created. */
    created_at: string;
    /** IAM ID of the user or service which created the resource. */
    created_by_id: string;
    /** The last time the resource was modified. */
    last_modified_at: string;
    /** IAM ID of the user or service which modified the resource. */
    last_modified_by_id: string;
  }

  /**
   * A zone assignment output object (full detail).
   */
  export interface ZoneAssignment {
    /** The globally unique ID of the zone assignment. */
    id: string;
    /** The zone assignment CRN. */
    crn: string;
    /** The ID of the account that owns the zones being assigned. */
    account_id: string;
    /** The enterprise target entity. */
    target: ZoneAssignmentTarget;
    /** The zone that was assigned. */
    zone: ZoneAssignmentZone;
    /** The last or in-progress enterprise operation on the zone assignment. */
    operation: ZoneAssignment.Constants.Operation | string;
    /** The current status of the zone assignment. */
    status: ZoneAssignment.Constants.Status | string;
    /** The per-target results of applying the assignment. */
    resources: ZoneAssignmentResource[];
    /** The href link to the resource. */
    href: string;
    /** The time the resource was created. */
    created_at: string;
    /** IAM ID of the user or service which created the resource. */
    created_by_id: string;
    /** The last time the resource was modified. */
    last_modified_at: string;
    /** IAM ID of the user or service which modified the resource. */
    last_modified_by_id: string;
  }
  export namespace ZoneAssignment {
    export namespace Constants {
      /** The last or in-progress enterprise operation on the zone assignment. */
      export enum Operation {
        APPLY = 'apply',
        UPDATE = 'update',
        REMOVE = 'remove',
      }
      /** The current status of the zone assignment. */
      export enum Status {
        ACCEPTED = 'accepted',
        IN_PROGRESS = 'in_progress',
        SUCCEEDED = 'succeeded',
        FAILURE = 'failure',
        SUPERSEDED = 'superseded',
      }
    }
  }

  /**
   * The response body for a create zone assignment request.
   */
  export interface ZoneAssignmentBulkOutput {
    /** The list of created zone assignments. */
    assignments: ZoneAssignment[];
  }

  /**
   * The response object of the list_zone_assignments operation.
   */
  export interface ZoneAssignmentList {
    /** The number of returned results. */
    count: number;
    /** The returned zone assignments. */
    assignments: ZoneAssignmentSummary[];
  }

  /**
   * The per-target result of a zone assignment.
   */
  export interface ZoneAssignmentResource {
    /** The enterprise target entity this result applies to. */
    target: EnterpriseTarget;
    /** The zone application result for this target. */
    zone: EnterpriseResource;
  }

  /**
   * A zone assignment summary output object (list view).
   */
  export interface ZoneAssignmentSummary {
    /** The globally unique ID of the zone assignment. */
    id: string;
    /** The zone assignment CRN. */
    crn: string;
    /** The ID of the account that owns the zones being assigned. */
    account_id: string;
    /** The enterprise target entity. */
    target: ZoneAssignmentSummaryTarget;
    /** The zone that was assigned. */
    zone: ZoneAssignmentSummaryZone;
    /** The last or in-progress enterprise operation on the zone assignment. */
    operation: ZoneAssignmentSummary.Constants.Operation | string;
    /** The current status of the zone assignment. */
    status: ZoneAssignmentSummary.Constants.Status | string;
    /** The href link to the resource. */
    href: string;
    /** The time the resource was created. */
    created_at: string;
    /** IAM ID of the user or service which created the resource. */
    created_by_id: string;
    /** The last time the resource was modified. */
    last_modified_at: string;
    /** IAM ID of the user or service which modified the resource. */
    last_modified_by_id: string;
  }
  export namespace ZoneAssignmentSummary {
    export namespace Constants {
      /** The last or in-progress enterprise operation on the zone assignment. */
      export enum Operation {
        APPLY = 'apply',
        UPDATE = 'update',
        REMOVE = 'remove',
      }
      /** The current status of the zone assignment. */
      export enum Status {
        ACCEPTED = 'accepted',
        IN_PROGRESS = 'in_progress',
        SUCCEEDED = 'succeeded',
        FAILURE = 'failure',
        SUPERSEDED = 'superseded',
      }
    }
  }

  /**
   * The enterprise target entity.
   */
  export interface ZoneAssignmentSummaryTarget {
    /** The type of the enterprise target. */
    type: ZoneAssignmentSummaryTarget.Constants.Type | string;
    /** The ID of the enterprise target entity. */
    id: string;
  }
  export namespace ZoneAssignmentSummaryTarget {
    export namespace Constants {
      /** The type of the enterprise target. */
      export enum Type {
        ACCOUNT = 'Account',
        ACCOUNTGROUP = 'AccountGroup',
        ENTERPRISE = 'Enterprise',
      }
    }
  }

  /**
   * The zone that was assigned.
   */
  export interface ZoneAssignmentSummaryZone {
    /** The ID of the network zone. */
    id: string;
  }

  /**
   * The enterprise target entity.
   */
  export interface ZoneAssignmentTarget {
    /** The type of the enterprise target. */
    type: ZoneAssignmentTarget.Constants.Type | string;
    /** The ID of the enterprise target entity. */
    id: string;
  }
  export namespace ZoneAssignmentTarget {
    export namespace Constants {
      /** The type of the enterprise target. */
      export enum Type {
        ACCOUNT = 'Account',
        ACCOUNTGROUP = 'AccountGroup',
        ENTERPRISE = 'Enterprise',
      }
    }
  }

  /**
   * The zone that was assigned.
   */
  export interface ZoneAssignmentZone {
    /** The ID of the network zone. */
    id: string;
  }

  /**
   * A reference to a network zone to be assigned.
   */
  export interface ZoneAssignmentZoneSpec {
    /** The ID of the network zone. */
    id: string;
  }

  /**
   * The response object of the ListZones operation.
   */
  export interface ZoneList {
    /** The number of returned results. */
    count: number;
    /** The returned zones. */
    zones: ZoneSummary[];
    /** The maximum number of zones returned in the response. */
    limit?: number;
    /** A link to the first page of results. Present when pagination is used (limit parameter is specified). */
    first?: ZoneListFirst;
    /** A link to the next page of results. Present when there are more results available. */
    next?: ZoneListNext;
  }

  /**
   * A link to the first page of results. Present when pagination is used (limit parameter is specified).
   */
  export interface ZoneListFirst {
    /** The URL for the first page. */
    href?: string;
  }

  /**
   * A link to the next page of results. Present when there are more results available.
   */
  export interface ZoneListNext {
    /** The URL for the next page, including the start token. */
    href?: string;
  }

  /**
   * An output zone summary.
   */
  export interface ZoneSummary {
    /** The globally unique ID of the zone. */
    id: string;
    /** The zone CRN. */
    crn: string;
    /** The name of the zone. */
    name: string;
    /** The description of the zone. */
    description?: string;
    /** A preview of addresses in the zone (3 addresses maximum). */
    addresses_preview: Address[];
    /** The number of addresses in the zone. */
    address_count: number;
    /** The number of excluded addresses in the zone. */
    excluded_count: number;
    /** The href link to the resource. */
    href: string;
    /** The time the resource was created. */
    created_at: string;
    /** IAM ID of the user or service which created the resource. */
    created_by_id: string;
    /** The last time the resource was modified. */
    last_modified_at: string;
    /** IAM ID of the user or service which modified the resource. */
    last_modified_by_id: string;
  }

  /**
   * A single IP address. IPv4 and IPv6 are supported.
   */
  export interface AddressIPAddress extends Address {
    /** The type of address. */
    type: AddressIPAddress.Constants.Type | string;
    /** The IP address. */
    value: string;
    /** The address id (for use by terraform only). */
    id?: string;
  }
  export namespace AddressIPAddress {
    export namespace Constants {
      /** The type of address. */
      export enum Type {
        IPADDRESS = 'ipAddress',
      }
    }
  }

  /**
   * An IP address range. IPv4 and IPv6 are supported.
   */
  export interface AddressIPAddressRange extends Address {
    /** The type of address. */
    type: AddressIPAddressRange.Constants.Type | string;
    /** The ip range in <first-ip>-<last-ip> format. */
    value: string;
    /** The address id (for use by terraform only). */
    id?: string;
  }
  export namespace AddressIPAddressRange {
    export namespace Constants {
      /** The type of address. */
      export enum Type {
        IPRANGE = 'ipRange',
      }
    }
  }

  /**
   * A single Instance address.
   */
  export interface AddressInstance extends Address {
    /** The type of address. */
    type: AddressInstance.Constants.Type | string;
    /** The instance CRN. */
    value: string;
    /** The address id (for use by terraform only). */
    id?: string;
  }
  export namespace AddressInstance {
    export namespace Constants {
      /** The type of address. */
      export enum Type {
        INSTANCE = 'instance',
      }
    }
  }

  /**
   * A service reference.
   */
  export interface AddressServiceRef extends Address {
    /** The type of address. */
    type: AddressServiceRef.Constants.Type | string;
    /** A service reference value. */
    ref: ServiceRefValue;
    /** The address id (for use by terraform only). */
    id?: string;
  }
  export namespace AddressServiceRef {
    export namespace Constants {
      /** The type of address. */
      export enum Type {
        SERVICEREF = 'serviceRef',
      }
    }
  }

  /**
   * A subnet in CIDR format.
   */
  export interface AddressSubnet extends Address {
    /** The type of address. */
    type: AddressSubnet.Constants.Type | string;
    /** The subnet in CIDR format. */
    value: string;
    /** The address id (for use by terraform only). */
    id?: string;
  }
  export namespace AddressSubnet {
    export namespace Constants {
      /** The type of address. */
      export enum Type {
        SUBNET = 'subnet',
      }
    }
  }

  /**
   * A single VPC address.
   */
  export interface AddressVPC extends Address {
    /** The type of address. */
    type: AddressVPC.Constants.Type | string;
    /** The VPC CRN. */
    value: string;
    /** The address id (for use by terraform only). */
    id?: string;
  }
  export namespace AddressVPC {
    export namespace Constants {
      /** The type of address. */
      export enum Type {
        VPC = 'vpc',
      }
    }
  }

  /*************************
   * pager classes
   ************************/

  /**
   * ZonesPager can be used to simplify the use of listZones().
   */
  export class ZonesPager {
    protected _hasNext: boolean;

    protected pageContext: any;

    protected client: ContextBasedRestrictionsV1;

    protected params: ContextBasedRestrictionsV1.ListZonesParams;

    /**
     * Construct a ZonesPager object.
     *
     * @param {ContextBasedRestrictionsV1}  client - The service client instance used to invoke listZones()
     * @param {Object} params - The parameters to be passed to listZones()
     * @constructor
     * @returns {ZonesPager}
     */
    constructor(
      client: ContextBasedRestrictionsV1,
      params: ContextBasedRestrictionsV1.ListZonesParams
    ) {
      if (params && params.start) {
        throw new Error(`the params.start field should not be set`);
      }

      this._hasNext = true;
      this.pageContext = { next: undefined };
      this.client = client;
      this.params = JSON.parse(JSON.stringify(params || {}));
    }

    /**
     * Returns true if there are potentially more results to be retrieved by invoking getNext().
     * @returns {boolean}
     */
    public hasNext(): boolean {
      return this._hasNext;
    }

    /**
     * Returns the next page of results by invoking listZones().
     * @returns {Promise<ContextBasedRestrictionsV1.ZoneSummary[]>}
     */
    public async getNext(): Promise<ContextBasedRestrictionsV1.ZoneSummary[]> {
      if (!this.hasNext()) {
        throw new Error('No more results available');
      }

      if (this.pageContext.next) {
        this.params.start = this.pageContext.next;
      }
      const response = await this.client.listZones(this.params);
      const { result } = response;

      let next;
      if (result && result.next) {
        if (result.next.href) {
          next = getQueryParam(result.next.href, 'start');
        }
      }
      this.pageContext.next = next;
      if (!this.pageContext.next) {
        this._hasNext = false;
      }
      return result.zones;
    }

    /**
     * Returns all results by invoking listZones() repeatedly until all pages of results have been retrieved.
     * @returns {Promise<ContextBasedRestrictionsV1.ZoneSummary[]>}
     */
    public async getAll(): Promise<ContextBasedRestrictionsV1.ZoneSummary[]> {
      const results: ZoneSummary[] = [];
      while (this.hasNext()) {
        const nextPage = await this.getNext();
        results.push(...nextPage);
      }
      return results;
    }
  }
}

export = ContextBasedRestrictionsV1;
