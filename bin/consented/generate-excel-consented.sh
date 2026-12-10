#!/usr/bin/env bash
ENABLE_WA=${ENABLE_WA:-false}

if [ "$ENABLE_WA" = "true" ]; then
  publishWAEvent="Y"
else
  publishWAEvent="N"
fi
outputFile="../definitions/consented/xlsx/ccd-config-${FR_ENV:-base}-consented-${GIT_COMMIT:-base}.xlsx"

echo "Creating definition for ENABLE_WA = '${ENABLE_WA}' flag with value CCD_DEF_PUBLISH = ${publishWAEvent}"

pushd ccd-definition-processor && \
  CCD_DEF_CASE_TYPE_ID=FinancialRemedyMVP2 \
  CCD_DEF_PUBLISH=${publishWAEvent:-N} \
  yarn --cwd ccd-definition-processor json2xlsx \
  -D ../definitions/consented/json \
  -e ${EXCLUDE} \
  -o ${outputFile} && \
popd
